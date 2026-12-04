@contextmanager
def temporary_change(obj, attr, value):
    """Temporarily change an object attribute, restoring it afterward."""
    original = getattr(obj, attr, None)
    setattr(obj, attr, value)
    try:
        yield
    finally:
        setattr(obj, attr, original)
