from sqlalchemy import Column, Boolean, String, Integer, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.ext.declarative import declarative_base

Base = declarative_base()

class User(Base):
    __tablename__ = 'users'

    id = Column(Integer, primary_key=True, autoincrement=True)
    username = Column(String(50), unique=True, nullable=False)
    email = Column(String(100), unique=True, nullable=False)
    password = Column(String(255), nullable=False)
    enabled = Column(Boolean, default=True)
    active = Column(Boolean, default=False)
    password_never_expires = Column(Boolean, default=False)
    user_group_id = Column(Integer, ForeignKey('user_groups.id'))
    staff_info = Column(String(255))

    user_group = relationship("UserGroup", back_populates="users")

class UserGroup(Base):
    __tablename__ = 'user_groups'

    id = Column(Integer, primary_key=True, autoincrement=True)
    name = Column(String(50), unique=True, nullable=False)
    users = relationship("User", back_populates="user_group")