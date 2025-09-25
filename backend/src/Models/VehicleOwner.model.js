import mongoose, { Schema } from 'mongoose';
import mongooseAggregatePaginate from 'mongoose-aggregate-paginate-v2';

function generateUniqueId(length = 6) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let id = '';
  for (let i = 0; i < length; i++) {
    id += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return id;
}

const vehicleSchema = new Schema({
  fullName: {
    type: String,
    required: true,
    trim: true,
    index: true
  },
  email: {
    type: String,
    required: true,
    trim: true,
    lowercase: true
  },
  phoneNumber: {
    type: String,
    required: true,
    trim: true
  },
  nid: {
    type: String,
    required: true,
    trim: true
  },
  address: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    required: true
  },
  vehiclePlateNumber: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
  },
  chassisNumber: {
    type: String,
    unique: true,
    sparse: true,
    trim: true,
  },
  licenseImage: {
    type: String,
    required: true
  },
  documentImage: {
    type: String,
    required: true
  },
  qrImageUrl: {
    type: String 
  },
  vehicleType: {
    type: String,
    enum: ["Bike", "Car"],
    required: true,
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  customId: {
    type: String,
    unique: true,
    required: true
  }
}, { timestamps: true });

vehicleSchema.pre("validate", function(next) {
  if (!(this.vehiclePlateNumber?.trim()) && !(this.chassisNumber?.trim())) {
    this.invalidate("vehiclePlateNumber", "Either vehicle plate number or chassis number is required");
  }
  next();
});

vehicleSchema.pre("validate", async function(next) {
  if (this.isNew && !this.customId) {
    let unique = false;
    while (!unique) {
      const newId = generateUniqueId(6);
      const exists = await mongoose.models.VehicleOwner.findOne({ customId: newId });
      if (!exists) {
        this.customId = newId;
        unique = true;
      }
    }
  }
  next();
});

vehicleSchema.plugin(mongooseAggregatePaginate);

export const VehicleOwner = mongoose.model("VehicleOwner", vehicleSchema);
