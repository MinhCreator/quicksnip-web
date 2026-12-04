from hypothesis import given, strategies as st


@given(
    st.lists(st.integers(min_value=0, max_value=1000), min_length=1),
)
def test_sort_always_returns_sorted(numbers: list[int]) -> None:
    result = my_sort(numbers)
    assert all(result[i] <= result[i + 1] for i in range(len(result) - 1))
