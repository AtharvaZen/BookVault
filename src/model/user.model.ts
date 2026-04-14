import mongoose, { Model, Schema } from "mongoose";

interface IUser {
    _id?: string;
    name: string;
    email: string;
    phone: string;
    username: string;
    password: string;
    booksAdded: string[];
    role: string;
}

const user = new Schema<IUser>({
    name: { type: String, trim: true, required: true },
    email: { type: String, required: true, unique: true },
    phone: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    booksAdded: [{ type: Schema.Types.ObjectId, ref: "Book" }],
    role: { type: String, enum: [ "creator", "visitor", "admin"], default: "user" }
});



const User: Model<IUser> = mongoose.model<IUser>("User", user);

export { User, IUser };