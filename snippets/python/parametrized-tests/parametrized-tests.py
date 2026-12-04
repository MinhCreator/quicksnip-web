@pytest.mark.parametrize(
    "input_value,expected",
    [
        (0.8, "high"),
        (0.3, "medium"),
        (-0.5, "low"),
        (0.0, "none"),
    ],
)
def test_signal_strength(input_value: float, expected: str) -> None:
    assert classify_strength(input_value) == expected
