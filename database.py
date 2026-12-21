from sqlalchemy import Column
from sqlalchemy import String
from sqlalchemy import Integer
from sqlalchemy.orm import declarative_base
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy import Boolean
import os
from dotenv import load_dotenv
load_dotenv()

base = declarative_base()


class User(base):
	__tablename__ = "users"
	id = Column(Integer, primary_key = True)
	name = Column(String)
	email = Column(String)
	password = Column(String)
	confirmed=Column(Boolean,default=False)
	mystery_text = Column(String)
	image_name = Column(String)

class feeddeback(base):
	__tablename__ = "aiwena"
	id = Column(Integer,primary_key=True)
	message= Column(String)
	
connection = create_engine(os.getenv("DATABASELINK"))
base.metadata.create_all(connection)
os.getenv(DATABASELINK)
newsession = sessionmaker(connection)
session = newsession()#this session is like a key




