use members_ST10444941 

db.members.insertMany([
  {
    "Member Name": "Debbie",
    "Member Surname": "Theart",
    "Member DOB": "1980-03-17"
  },
  {
    "Member Name": "Thomas",
    "Member Surname": "Duncan",
    "Member DOB": "1976-08-12"
  },
])

db.members.find().pretty()

db.members.find({ "Member DOB": { $gt: "1979-01-12" } }).pretty()
