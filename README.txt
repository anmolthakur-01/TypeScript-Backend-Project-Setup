Nodejs + Express + Typescript Project Setup
initialize node -> npm init -y
npm install express
npm install typescript @types/node @types/express ts-node --save-dev

express: The Express framework.
typescript: TypeScript compiler.
@types/node: Type definitions for Node.js.
@types/express: Type definitions for Express.
ts-node: TypeScript execution environment for Node.js.

npx tsc --init

Create the Folder Structure



----------------------------   MODEL   ----------------------------
1️⃣ Import Statement
import mongoose, { Schema, Document } from "mongoose";
🔹 What
mongoose → main MongoDB ODM library
Schema → used to define the structure of a MongoDB document
Document → TypeScript type representing a MongoDB document
🔹 Why
MongoDB is schema-less, but Mongoose adds structure
TypeScript needs types, MongoDB doesn’t give them → we add them

2️⃣ IUser Interface
export interface IUser extends Document {
  name: string;
  email: string;
  createdAt: Date;
}
🔹 What
IUser is a TypeScript interface
It describes what a User document looks like in code
🔹 Why extends Document
Because Mongoose documents already have:
_id
save()
toJSON()
timestamps
So by extending Document, your IUser gets:
user._id
user.save()
user.createdAt
🔹 Why not plain interface?
Without Document:
User.find() // TypeScript won’t know this is a Mongoose doc
With Document:
✔ Full IntelliSense
✔ Type safety
✔ No TS errors

3️⃣ UserSchema Declaration
const UserSchema: Schema = new Schema(
🔹 What
Schema defines how data is stored in MongoDB
It enforces structure at database level
🔹 Why use Schema?
MongoDB allows anything:
{ "abc": 123 }
Schema ensures:
Required fields
Correct data types
Automatic timestamps
Indexes & constraints

4️⃣ name Field
name: {
  type: String,
  required: true,
  trim: true
}
🔹 What
type: String → only strings allowed
required: true → field is mandatory
trim: true → removes extra spaces
🔹 Why
Prevents bad data:
{ "name": "   Anmol   " }
Stored as:
{ "name": "Anmol" }
✔ Clean data
✔ No empty name allowed

5️⃣ email Field
email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true
}
🔹 What
unique: true → creates a unique index
lowercase: true → auto converts to lowercase
🔹 Why
Prevents duplicate users:
anmol@gmail.com
Anmol@gmail.com ❌ duplicate avoided
✔ Database-level protection
✔ Cleaner data
⚠️ unique is NOT validation — it’s an index

6️⃣ Schema Options
{ timestamps: true }
🔹 What
Automatically adds:
createdAt: Date
updatedAt: Date
🔹 Why
You don’t want to manually manage timestamps.
Now every user has:
{
  "createdAt": "2026-02-07T...",
  "updatedAt": "2026-02-07T..."
}

7️⃣ Creating the Model
export const User = mongoose.model<IUser>("User", UserSchema);
🔹 What
Converts Schema → usable Model
"User" → collection name (users)
<IUser> → TypeScript typing
🔹 Why
Model gives you DB methods:
User.create()
User.find()
User.findById()
User.deleteOne()
And TypeScript knows:
user.name  // string
user.email // string
✔ No any
✔ No runtime surprises
🔁 How Everything Connects
Layer	    Purpose
Interface	Type safety (TypeScript)
Schema	    DB structure & validation
Model	    DB operations


----------------------------   CONTROLLER   ----------------------------
