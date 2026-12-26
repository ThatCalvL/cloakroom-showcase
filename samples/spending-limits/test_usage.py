# Copyright (c) 2026 Calvin (Yuchen) Li. All rights reserved. For reading only: see LICENSE.
# A small part of Cloakroom. Cloakroom itself is private and is not in this repository.

from concurrent.futures import ThreadPoolExecutor

from fastapi import HTTPException

from app import usage
from app.database import SessionLocal


# _sign_in creates a new person with the given limits and returns a signed-in client.
def test_simultaneous_requests_cannot_pass_the_limit():
    user_id = _sign_in(looks_limit=5).get("/api/me").json()["id"]

    def reserve(_):
        with SessionLocal() as db:
            try:
                usage.reserve(db, user_id, looks=1)
                return True
            except HTTPException:
                return False

    with ThreadPoolExecutor(16) as pool:
        assert sum(pool.map(reserve, range(40))) == 5
