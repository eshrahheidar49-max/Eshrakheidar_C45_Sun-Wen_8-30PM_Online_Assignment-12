import mongoose from "mongoose";
import {
  GenderEnum,
  providerEnum,
  RoleEnum,
} from "../../common/Enum/user.enum.js";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      //  required: true,

      maxLength: 10,
      trim: true,
    },
    lastName: {
      type: String,
      //  required: true,

      maxLength: 10,
      trim: true,
    },
    password: {
      type: String,
      required: function () {
        return this.provider == providerEnum.google ? false : true;
      },
      trim: true,
      minlength: 6,
    },
    email: {
      type: String,
      unique: true,
      required: true,
      trim: true,
      //lowercase: true,
    },
    age: {
      type: Number,
    },
    gender: {
      type: String,
      enum: Object.values(GenderEnum),
      default: GenderEnum.male,
    },
    phone: {
      type: String,
    },
    profilePicture: {
     
      secure_url:{type:String , require:true},
      public_id:{type:String , require:true},
    },
    confirmed: Boolean,
    provider: {
      type: String,
      enum: Object.values(providerEnum),
      default: providerEnum.system,
    },
    role: {
      type: String,
      enum: Object.values(RoleEnum),
      default: RoleEnum.user,
    },
    coverpicture: [{
      
      secure_url:{type:String , require:true},
      public_id:{type:String , require:true},
    }],
  },
  {
    timestamps: true,
    strictQuery: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);
userSchema
  .virtual("userName")

  .get(function () {
    return this.firstName + " " + this.lastName;
  })
  .set(function (v) {
    const parts = v.split(" ");
    this.firstName = parts[0];
    this.lastName = parts[1] || ""; // ✅ مش هيكسر لو مفيش مسافة
  });

const userModel = mongoose.models.user || mongoose.model("user", userSchema);
export default userModel;
