# Copyright (c) 2026 Calvin (Yuchen) Li. All rights reserved. For reading only: see LICENSE.
# A small part of Cloakroom. Cloakroom itself is private and is not in this repository.

"""Per-person limits. Usage is reserved before any money is spent and given back if the work fails.

Admins have no limit, but what they use is still counted.
"""

from fastapi import HTTPException
from sqlalchemy import and_, or_, update
from sqlalchemy.orm import Session

from app.models.domain import User


def reserve(db: Session, user_id: int, *, looks: int = 0, spins: int = 0) -> None:
    # One conditional update, so requests sent at the same moment cannot go over the limit together.
    result = db.execute(
        update(User)
        .where(
            User.id == user_id,
            or_(
                User.is_admin,
                and_(User.looks_used + looks <= User.looks_limit, User.spins_used + spins <= User.spins_limit),
            ),
        )
        .values(looks_used=User.looks_used + looks, spins_used=User.spins_used + spins)
    )
    db.commit()
    if not result.rowcount:
        what = "360° views" if spins else "looks"
        raise HTTPException(status_code=429, detail=f"You do not have enough {what} left for this.")


def give_back(db: Session, user_id: int, *, looks: int = 0, spins: int = 0) -> None:
    db.execute(
        update(User)
        .where(User.id == user_id)
        .values(looks_used=User.looks_used - looks, spins_used=User.spins_used - spins)
    )
    db.commit()
