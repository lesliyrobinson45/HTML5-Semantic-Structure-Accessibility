/**
 * Setup Verification Script
 * Checks if all required dependencies and configurations are in place
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 Portfolio Website Setup Verification\n');
console.log('='.repeat(50));

let allChecks = true;

// Check 1: Node.js version
console.log('\n📦 Checking Node.js version...');
const nodeVersion = process.version;
const majorVersion = parseInt(nodeVersion.slice(1).split('.')[0]);
if (majorVersion >= 14) {
  console.log(`✅ Node.js ${nodeVersion} (OK)`);
} else {
  console.log(`❌ Node.js ${nodeVersion} (Update to v14 or higher)`);
  allChecks = false;
}

// Check 2: Required files
console.log('\n📄 Checking required files...');
const requiredFiles = [
  'package.json',
  '.env',
  'server.js',
  'models/Contact.js',
  'routes/contactRoutes.js',
  'views/index.html',
  'views/about.html',
  'views/skills.html',
  'views/projects.html',
  'views/contact.html',
  'public/css/style.css',
  'public/js/script.js'
];

requiredFiles.forEach(file => {
  if (fs.existsSync(path.join(__dirname, file))) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} (Missing)`);
    allChecks = false;
  }
});

// Check 3: Environment variables
console.log('\n⚙️  Checking environment variables...');
try {
  require('dotenv').config();
  
  if (process.env.MONGO_URI) {
    console.log(`✅ MONGO_URI is set`);
  } else {
    console.log(`❌ MONGO_URI is not set in .env`);
    allChecks = false;
  }
  
  if (process.env.PORT) {
    console.log(`✅ PORT is set (${process.env.PORT})`);
  } else {
    console.log(`⚠️  PORT not set (will use default 5000)`);
  }
} catch (error) {
  console.log(`❌ Error reading .env file`);
  allChecks = false;
}

// Check 4: Dependencies
console.log('\n📚 Checking dependencies...');
try {
  const packageJson = require('./package.json');
  const requiredDeps = [
    'express',
    'mongoose',
    'dotenv',
    'cors',
    'helmet',
    'express-rate-limit',
    'express-validator'
  ];
  
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies[dep]) {
      console.log(`✅ ${dep}`);
    } else {
      console.log(`❌ ${dep} (Run: npm install)`);
      allChecks = false;
    }
  });
} catch (error) {
  console.log(`❌ Error reading package.json`);
  allChecks = false;
}

// Check 5: Directories
console.log('\n📁 Checking directories...');
const requiredDirs = [
  'public',
  'public/css',
  'public/js',
  'public/images',
  'views',
  'models',
  'routes'
];

requiredDirs.forEach(dir => {
  if (fs.existsSync(path.join(__dirname, dir))) {
    console.log(`✅ ${dir}/`);
  } else {
    console.log(`❌ ${dir}/ (Missing)`);
    allChecks = false;
  }
});

// Check 6: MongoDB connection test
console.log('\n🗄️  Testing MongoDB connection...');
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolioDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  serverSelectionTimeoutMS: 5000
})
.then(() => {
  console.log('✅ MongoDB connection successful');
  console.log(`   Database: ${mongoose.connection.name}`);
  
  // Final summary
  printSummary(allChecks);
  
  mongoose.connection.close();
  process.exit(allChecks ? 0 : 1);
})
.catch(error => {
  console.log('❌ MongoDB connection failed');
  console.log(`   Error: ${error.message}`);
  console.log('\n💡 Make sure MongoDB is running:');
  console.log('   Windows: net start MongoDB');
  console.log('   macOS:   brew services start mongodb-community');
  console.log('   Linux:   sudo systemctl start mongod');
  
  allChecks = false;
  printSummary(allChecks);
  process.exit(1);
});

function printSummary(success) {
  console.log('\n' + '='.repeat(50));
  if (success) {
    console.log('\n✅ All checks passed! Your setup is ready.');
    console.log('\n🚀 Start the server with:');
    console.log('   npm run dev    (development mode)');
    console.log('   npm start      (production mode)');
    console.log('\n📖 Visit http://localhost:5000 in your browser\n');
  } else {
    console.log('\n❌ Some checks failed. Please fix the issues above.');
    console.log('\n📖 Refer to INSTALLATION.md for detailed setup instructions\n');
  }
}
