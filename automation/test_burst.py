from unittest import TestCase
from burst import settle,reserve,BudgetBusy,BurstFinished
class TestBudget(TestCase):
    def test_joint_reservation_and_usage(self):
        s=dict(limit=200,committed=0,accounted=0,calls=0,pending={},closed=False)
        reserve(s,'a',130)
        with self.assertRaises(BudgetBusy): reserve(s,'b',71)
        settle(s,'a',dict(input_tokens=2,output_tokens=1),(12,48))
        self.assertEqual(s['accounted'],72)
        reserve(s,'b',128)
        settle(s,'b',None,(12,48))
        with self.assertRaises(BurstFinished): reserve(s,'c',1)
        self.assertEqual(s['committed'],200)
