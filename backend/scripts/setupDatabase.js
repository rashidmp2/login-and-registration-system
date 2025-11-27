const mongoose = require('mongoose');
require('dotenv').config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/fullstack_auth_db';

async function setupDatabase() {
  try {
    console.log('Starting database setup...\n');

    console.log(`Connecting to MongoDB at ${MONGODB_URI}...`);
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB\n');

    const db = mongoose.connection.db;
    const dbName = db.databaseName;

    console.log(`Database name: ${dbName}\n`);

    const collections = await db.listCollections().toArray();
    const usersCollectionExists = collections.some(col => col.name === 'users');

    if (usersCollectionExists) {
      console.log('Users collection already exists');
      console.log('If you want to start fresh, drop the collection first.\n');
    } else {
      console.log('Creating users collection...');

      await db.createCollection('users', {
        validator: {
          $jsonSchema: {
            bsonType: 'object',
            required: ['email', 'password', 'name', 'dob', 'role', 'status'],
            properties: {
              email: {
                bsonType: 'string',
                description: 'Email address - must be a string and is required'
              },
              password: {
                bsonType: 'string',
                description: 'Hashed password - must be a string and is required'
              },
              name: {
                bsonType: 'string',
                description: 'User full name - must be a string and is required'
              },
              dob: {
                bsonType: 'string',
                description: 'Date of birth - must be a string and is required'
              },
              role: {
                bsonType: 'string',
                enum: ['User', 'Admin'],
                description: 'User role - must be User or Admin'
              },
              status: {
                bsonType: 'string',
                enum: ['Active', 'Inactive', 'Pending'],
                description: 'User status - must be Active, Inactive, or Pending'
              }
            }
          }
        }
      });
      console.log('Users collection created\n');
    }

    console.log('Creating indexes...');
    const usersCollection = db.collection('users');
    
    await usersCollection.createIndex({ email: 1 }, { unique: true });
    console.log('Created unique index on email');
    
    await usersCollection.createIndex({ createdAt: -1 });
    console.log('Created index on createdAt');
    
    await usersCollection.createIndex({ status: 1 });
    console.log('Created index on status\n');

    const count = await usersCollection.countDocuments();
    const indexes = await usersCollection.indexes();
    console.log('Collection Statistics:');
    console.log(`   - Collection: users`);
    console.log(`   - Documents: ${count}`);
    console.log(`   - Indexes: ${indexes.length}\n`);

    console.log('Database setup completed successfully!\n');
    console.log('Summary:');
    console.log(`   - Database: ${dbName}`);
    console.log(`   - URI: ${MONGODB_URI}`);
    console.log(`   - Collections: users`);
    console.log(`   - Indexes: email (unique), createdAt, status\n`);
    console.log(' You can now start the application with: pnpm dev\n');

  } catch (error) {
    console.error('Database setup failed:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
    process.exit(0);
  }
}

setupDatabase();
