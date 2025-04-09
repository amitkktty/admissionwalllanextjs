import formidable from 'formidable';
import path from 'path';
import fs from 'fs';

// Disable the default body parser
export const config = {
  api: {
    bodyParser: false, // Disables the default body parser for file handling
  },
};

export default function handler(req, res) {
  if (req.method === 'POST') {
    const form = new formidable.IncomingForm();
    const uploadDir = path.join(process.cwd(), 'public', 'uploads'); // Fix path issue

    // Ensure the upload directory exists
    if (!fs.existsSync(uploadDir)) {
      console.error('Upload directory does not exist. Creating directory...');
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    form.uploadDir = uploadDir; // Define the upload directory
    form.keepExtensions = true; // Keep file extension

    // Parse the incoming form data
    form.parse(req, (err, fields, files) => {
      if (err) {
        console.error('Error during file parsing:', err);
        return res.status(500).json({ success: false, error: 'Error parsing form data' });
      }

      const file = files.image ? files.image[0] : null; // Get the uploaded file

      if (!file) {
        console.error('No file uploaded');
        return res.status(400).json({ success: false, error: 'No file uploaded' });
      }

      const filePath = `/uploads/${path.basename(file.filepath)}`; // Path to the uploaded file

      // Move the file from the temporary location to the final destination
      try {
        const targetPath = path.join(uploadDir, path.basename(file.filepath));
        fs.renameSync(file.filepath, targetPath); // Move the file to its final destination
        console.log('File uploaded successfully:', targetPath);

        // Respond with the file path
        return res.status(200).json({
          success: true,
          message: 'File uploaded successfully',
          filePath: filePath,
        });
      } catch (moveError) {
        console.error('Error moving file:', moveError);
        return res.status(500).json({ success: false, error: 'Error moving the file' });
      }
    });
  } else {
    res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }
}
