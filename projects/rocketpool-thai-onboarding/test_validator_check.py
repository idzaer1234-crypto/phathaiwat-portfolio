import unittest
from unittest.mock import Mock

from validator_check import Answers, collect_answers


class QuestionnaireTests(unittest.TestCase):
    def test_records_valid_answers_without_pass_fail(self):
        values = iter(["32", "2"])
        output = Mock()
        result = collect_answers(lambda _: next(values), output)
        self.assertEqual(result, Answers(32.0, 2.0))
        joined = " ".join(call.args[0] for call in output.call_args_list)
        self.assertIn("cannot determine hardware suitability", joined)
        self.assertNotIn("meets requirements", joined)
        self.assertNotIn("eligible", joined)

    def test_invalid_numeric_input_is_rejected(self):
        output = Mock()
        result = collect_answers(lambda _: "not-a-number", output)
        self.assertIsNone(result)
        self.assertIn("valid numeric", " ".join(call.args[0] for call in output.call_args_list))

    def test_negative_input_is_rejected(self):
        values = iter(["-1", "1"])
        output = Mock()
        result = collect_answers(lambda _: next(values), output)
        self.assertIsNone(result)
        self.assertIn("cannot be negative", " ".join(call.args[0] for call in output.call_args_list))

    def test_no_input_is_handled(self):
        output = Mock()
        result = collect_answers(lambda _: (_ for _ in ()).throw(EOFError()), output)
        self.assertIsNone(result)


if __name__ == "__main__":
    unittest.main()
