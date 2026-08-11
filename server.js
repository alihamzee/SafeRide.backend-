const app = require('./app'); 
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const PORT = process.env.PORT || 5000;

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('✅ MongoDB Connected Successfully!');
})
.catch((err) => {
  console.error('❌ MongoDB Connection Error:', err.message);
});
    
app.listen(PORT, () => {
  console.log(` SafeRide Server running on port ${PORT}`);
  console.log(`📍 http://localhost:${PORT}`);
});