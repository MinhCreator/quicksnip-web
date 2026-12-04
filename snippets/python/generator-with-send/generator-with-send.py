def accumulator() -> Generator[float, float, None]:
    """Accumulator generator that receives values via send()."""
    total = 0.0
    while True:
        value = yield total
        total += value


acc = accumulator()
next(acc)  # Initialize
print(acc.send(10))  # 10.0
print(acc.send(20))  # 30.0
print(acc.send(30))  # 60.0
