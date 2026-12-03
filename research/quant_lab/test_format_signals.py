"""Math/boundary tests; opt-in real tests read only the existing development scope."""

import json
import socket
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from . import format_signals as f


class SignalMathTests(unittest.TestCase):
    def test_uncertainty_and_multiple_testing(self):
        result = f.estimate({str(i): 1.0 for i in range(6)}, 13)
        self.assertEqual(result["interval_95"], [1.0, 1.0])
        self.assertEqual(result["reference_p"], 2 / 64)
        self.assertIsNone(f.estimate({"one": 100}, 13)["reference_p"])
        family = [{"reference_p": p} for p in (.01, .04, .03, None)]
        f.adjust_bh(family)
        self.assertEqual([r["family_q"] for r in family], [.03, .04, .04, None])

    def test_no_contrast_from_creator_popularity_or_missing_values(self):
        # Artificial arithmetic boundary input, not a research dataset or claimed result.
        rows = [{"id": f"{c}{i}", "creator": c, "age_calendar_days": 2, "views": value,
                 "annotations": {"hook_type": label}}
                for c, value, label in [("a", 10, "Fact"), ("b", 100000, "Question")]
                for i in range(5)]
        self.assertEqual(f.contrasts(rows, "hook_type", "Fact"), {})
        rows[0]["views"] = None
        rows[1]["annotations"]["hook_type"] = None
        self.assertEqual(f.contrasts(rows, "hook_type", "Fact"), {})
        self.assertIsNone(f.predictive_gate([])["rank_correlation"])
        self.assertEqual(f.predictive_gate([{"metric_observed_at": "2026-01-01T00:00:00Z"}])["status"], "NOT EVALUABLE")

    def test_changed_manifest_rejected_before_database_access(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d) / "split.json"
            p.write_text('{"partitions":{}}')
            with self.assertRaisesRegex(ValueError, "unchanged"):
                f.load_review(Path(d), p)


class RealSignalTests(unittest.TestCase):
    data_dir = None
    split = None

    def test_real_report_offline_deterministic_and_holdout_sealed(self):
        if self.data_dir is None:
            self.skipTest("Pass explicit authorized research --data-dir and --split")
        manifest = json.loads(self.split.read_text())
        sealed = set(manifest["partitions"]["test_sealed"]["post_ids"])
        original_loads = json.loads

        def guarded_loads(s, *args, **kwargs):
            result = original_loads(s, *args, **kwargs)
            if isinstance(result, dict) and result.get("id") in sealed:
                self.fail("Held-out payload decoded")
            return result

        paths = [self.data_dir / "catalog.sqlite", *sorted((self.data_dir / "sources").glob("*"))]
        before = {p: f.sha(p.read_bytes()) for p in paths if p.is_file()}
        with patch.object(socket.socket, "connect", side_effect=AssertionError("Network forbidden")), patch.object(json, "loads", guarded_loads):
            first = f.review(self.data_dir, self.split)
            second = f.review(self.data_dir, self.split)
        self.assertEqual(first, second)
        self.assertEqual(before, {p: f.sha(p.read_bytes()) for p in before})
        self.assertEqual(first["scope"]["analyzed_posts"], 237)
        self.assertEqual(first["scope"]["analyzed_creators"], 16)
        self.assertEqual(first["scope"]["heldout_payloads_read"], 0)
        self.assertEqual(first["scope"]["sealed_posts"], 63)
        self.assertEqual([(r["reels"], r["reel_creator_handles"]) for r in first["inventory"]], [(983, 971), (300, 21)])
        self.assertFalse({r["post_id"] for r in first["format_projections"]} & sealed)
        self.assertTrue(all(r["fields"]["cut_frequency"] is None for r in first["format_projections"]))
        self.assertTrue(all(not r["permission"]["generation_eligible"] for r in first["recommendation_review"]))
        self.assertEqual(first["prediction_test"]["status"], "NOT EVALUABLE")
        self.assertTrue(all(r["family_q"] is None or r["family_q"] > .05 for r in first["baseline"]["candidates"]))


if __name__ == "__main__":
    import argparse
    p = argparse.ArgumentParser()
    p.add_argument("--data-dir", type=Path)
    p.add_argument("--split", type=Path)
    args = p.parse_args()
    if bool(args.data_dir) != bool(args.split):
        p.error("Supply both --data-dir and --split")
    RealSignalTests.data_dir, RealSignalTests.split = args.data_dir, args.split
    unittest.main(argv=["test_format_signals"], verbosity=2)
