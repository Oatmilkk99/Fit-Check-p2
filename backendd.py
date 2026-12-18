from flask import Flask, jsonify, redirect, request
from flask import render_template
import flask
from sqlalchemy import FallbackAsyncAdaptedQueuePool
from sqlalchemy.orm.base import _inspect_mapped_class
from database import User, feeddeback
from uuid import uuid4
from sendmail import sendverficatttionnnemail
from flask import session as flasksession
from sqlalchemy.orm.attributes import flag_modified
from database import newsession


app = Flask(__name__)
app.secret_key = "mlybtjwif"

@app.route("/login",methods=["POST","GET"])
def login():
	if request.method == "POST":
		Email = request.form["email"]
		Password = request.form["password"]

		#read databaseee and check if it exists
		session = newsession()#this session is like a key
		fetched_user = session.query(User).filter(User.email==Email, User.password==Password).first()
    
		if fetched_user == None:
			print("userrrr si exist")
		else:
			#store user info in browser
			flasksession["email"]=Email
			flasksession["name"]=fetched_user.name
			flasksession["password"]=Password
			flasksession["image_name"]=fetched_user.image_name
			print("userrrrrr founddd no 404")
			return redirect("/workout")


	return render_template("loggedd.html")

@app.route("/signup",methods=["POST","GET"])

def signup():
	if request.method == "POST":
		Name = request.form["Name"]
		Email = request.form["email"]
		Password = request.form["password"]
		print(Name)
		print(Email)
		print(Password)
		#savetodatabase

		newuser = User(name=Name,email=Email,password=Password,mystery_text=str(uuid4()))
		session = newsession()#this session is like a key
		session.add(newuser)
		session.commit()
		#TO DO:send confirmation
		sendverficatttionnnemail("http://127.0.0.1:5000?q="+newuser.mystery_text,toomail=newuser.email)
		return render_template("verifiedd.html",email=Email)



	return render_template("signup.html")
@app.route("/workout")
def workout():
	if flasksession.get("email") == None:
		return redirect("/login")
	else:
		return render_template("workout.html",name=flasksession["name"],image_name=flasksession["image_name"])

@app.route("/")
def verify():
	#read mysterrryy texttt
	mysteryyttext = request.args.get("q")
	#checcck if in database
	session = newsession()#this session is like a key
	matchingguserr = session.query(User).filter(User.mystery_text==mysteryyttext).first()
	#if in database verify user
	if matchingguserr == None:
		return "this mysteryyttext is invalidd, hushhhh"
	else:
		matchingguserr.confirmed = True
		session.commit()
		return redirect("/login")
	return render_template("workout.html")

@app.route("/feedback",methods=["POST","GET"])
def feedd():
	if request.method == "POST":
		print(request.get_json())
		Message = request.get_json()["message"]

		newfeeddeback = feeddeback(message=Message)
		session = newsession()#this session is like a key
		session.add(newfeeddeback)
		session.commit()
	return jsonify({"SUCCESS!!":True})

@app.route("/profile",methods=["POST","GET"])
def profilee():
	if request.method == "POST":
		NewName = request.form["Name"]
		NewPfp = request.files["profilee_imagee"]
		print(NewPfp)
		NewEmail = request.form["email"]
		print(NewName)
		print(NewEmail)

		#read user from databseee

		print(flasksession["email"])
		print(flasksession["name"])

		session = newsession()#this session is like a key
		fetchedd_userr = session.query(User).filter(User.email==flasksession["email"],User.name==flasksession["name"]).first()
		fetchedd_userr.email = NewEmail
		fetchedd_userr.name= NewName
		fetchedd_userr.image_name = NewPfp.filename
		NewPfp.save("static/imagefolder/"+NewPfp.filename)


		flag_modified(fetchedd_userr,"email")
		flag_modified(fetchedd_userr,"image_name")
		flag_modified(fetchedd_userr,"name")
		session.commit()

		#update session cookies
		flasksession["name"]=NewName
		flasksession["email"]=NewEmail
		flasksession["image_name"]=NewPfp.filename



	return render_template("profilee.html",name=flasksession["name"],email=flasksession["email"],password=flasksession["password"],image_name=flasksession["image_name"])



@app.route("/logout")
def loggout():
	#delete session
	flasksession.clear()
	return redirect("/login")

@app.route("/profile/password",methods=["POST","GET"])
def password():
	if request.method =="POST":
		NewPassword = request.form["new_password"]
		session = newsession()#this session is like a key
		userbeingfetched = session.query(User).filter(User.password==flasksession["password"]).first()
		userbeingfetched.password = NewPassword

		flag_modified(userbeingfetched,"password")
		session.commit()

		flasksession["password"]=NewPassword


		return redirect("/profile")

@app.route("/profile/delete",methods=["POST","GET"])
def delete():
	if request.method=="POST":
		#delete user
		session = newsession()#this session is like a key
		fetchuser = session.query(User).filter(User.password==flasksession["password"],User.email==flasksession["email"]).first()
		session.delete(fetchuser)
		session.commit()
		flasksession.clear()

		return redirect("/signup")



#app.run()
