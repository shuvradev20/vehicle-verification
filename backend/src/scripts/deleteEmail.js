import mongoose from 'mongoose';

const updateIndexes = async () => {
    try {
        // Connect directly to DB
        await mongoose.connect('mongodb+srv://shuvra20:shuvra20@bike-verification-clust.aayfun6.mongodb.net/bikeVerification');

        const VehicleOwner = mongoose.connection.collection('vehicleowners');

        // Drop vehiclePlateNumber index if exists
        const indexes = await VehicleOwner.indexes();
        if (indexes.some(idx => idx.name === 'vehiclePlateNumber_1')) {
            await VehicleOwner.dropIndex('vehiclePlateNumber_1');
            console.log('vehiclePlateNumber index dropped');
        }

        // Drop engineNumber index if exists
        if (indexes.some(idx => idx.name === 'engineNumber_1')) {
            await VehicleOwner.dropIndex('engineNumber_1');
            console.log('engineNumber index dropped');
        }

        // Create sparse unique indexes
        await VehicleOwner.createIndex({ vehiclePlateNumber: 1 }, { unique: true, sparse: true });
        console.log('Sparse unique index created on vehiclePlateNumber');

        await VehicleOwner.createIndex({ engineNumber: 1 }, { unique: true, sparse: true });
        console.log('Sparse unique index created on engineNumber');

        process.exit();
    } catch (error) {
        console.error('Error updating indexes:', error);
        process.exit(1);
    }
};

updateIndexes();
