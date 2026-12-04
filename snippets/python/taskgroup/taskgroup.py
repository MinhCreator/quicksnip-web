async def fetch_all_with_tasks(user_ids: list[str]) -> list[dict]:
    """TaskGroup provides better error handling than asyncio.gather."""
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(fetch_user(uid)) for uid in user_ids]

    # If any task raised, it propagates here and other tasks are cancelled
    return [task.result() for task in tasks]
