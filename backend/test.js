require("dotenv").config();

const fs = require('fs');
const supabase = require('./lib/supabase');

async function testUpload() {
  // Read a local file into a buffer - point this at any real file on your machine
  const filePath = './vanji.jpeg'; // <-- change this to a real file path
  const fileBuffer = fs.readFileSync(filePath);
  const fileName = `test-${Date.now()}.png`;

  const { data, error } = await supabase.storage
    .from('avatar')
    .upload(fileName, fileBuffer, {
      contentType: 'image/png',
    });

  if (error) {
    console.error('Upload failed:', error);
    return;
  }

  console.log('Upload succeeded:', data);

  const { data: urlData } = supabase.storage
    .from('avatar')
    .getPublicUrl(fileName);
  console.log('Public URL:', urlData.publicUrl);
}

testUpload();