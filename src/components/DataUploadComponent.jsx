import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  LinearProgress,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import { CloudUpload, ExpandMore, CheckCircle, Error } from '@mui/icons-material';
import api from '../api';

const DataUploadComponent = () => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (selectedFile) => {
    if (selectedFile && selectedFile.type === 'text/csv') {
      setFile(selectedFile);
      setUploadResult(null);
    } else {
      alert('Please select a valid CSV file');
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);

    try {
      const response = await api.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setUploadResult(response.data);
    } catch (error) {
      setUploadResult({
        success: false,
        error: error.response?.data?.detail || 'Upload failed'
      });
    }
    setUploading(false);
  };


  return (
    <Card sx={{ p: 2, mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          📊 Upload Your Crop Data
        </Typography>
        
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Upload a CSV file with crop production data for analysis and validation.
          Required columns: State_Name, District_Name, Crop_Year, Season, Crop, Area, Production
        </Typography>

        {/* Upload Area */}
        <Box
          sx={{
            border: `2px dashed ${dragActive ? '#1976d2' : '#ccc'}`,
            borderRadius: 2,
            p: 3,
            textAlign: 'center',
            backgroundColor: dragActive ? '#f5f5f5' : 'transparent',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            mb: 2
          }}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => document.getElementById('file-input').click()}
        >
          <CloudUpload sx={{ fontSize: 48, color: 'text.secondary', mb: 1 }} />
          <Typography variant="h6" gutterBottom>
            {file ? file.name : 'Drop your CSV file here or click to browse'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Supported format: CSV files only
          </Typography>
          <input
            id="file-input"
            type="file"
            accept=".csv"
            onChange={handleFileInput}
            style={{ display: 'none' }}
          />
        </Box>

        {/* Upload Button */}
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <Button
            variant="contained"
            onClick={handleUpload}
            disabled={!file || uploading}
            startIcon={<CloudUpload />}
          >
            {uploading ? 'Uploading...' : 'Upload & Validate'}
          </Button>
          {file && (
            <Button
              variant="outlined"
              onClick={() => {
                setFile(null);
                setUploadResult(null);
              }}
            >
              Clear
            </Button>
          )}
        </Box>

        {/* Progress Bar */}
        {uploading && <LinearProgress sx={{ mb: 2 }} />}

        {/* Upload Results */}
        {uploadResult && (
          <Box>
            {uploadResult.success ? (
              <Alert severity="success" sx={{ mb: 2 }}>
                File uploaded and validated successfully!
              </Alert>
            ) : (
              <Alert severity="error" sx={{ mb: 2 }}>
                {uploadResult.error}
              </Alert>
            )}

            {uploadResult.success && uploadResult.validation && (
              <Box>
                {/* Validation Summary */}
                <Box sx={{ display: 'flex', gap: 2, mb: 2, flexWrap: 'wrap' }}>
                  <Chip
                    icon={<CheckCircle />}
                    label={`${uploadResult.validation.valid_rows} Valid Rows`}
                    color="success"
                  />
                  <Chip
                    icon={<Error />}
                    label={`${uploadResult.validation.invalid_rows} Invalid Rows`}
                    color={uploadResult.validation.invalid_rows > 0 ? 'error' : 'default'}
                  />
                  <Chip
                    label={`${uploadResult.validation.total_rows} Total Rows`}
                    color="primary"
                  />
                  {uploadResult.validation.average_yield && (
                    <Chip
                      label={`Avg Yield: ${uploadResult.validation.average_yield} tons/ha`}
                      color="info"
                    />
                  )}
                </Box>

                {/* Data Preview */}
                {uploadResult.preview && uploadResult.preview.length > 0 && (
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="h6">Data Preview (First 5 rows)</Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <TableContainer component={Paper}>
                        <Table size="small">
                          <TableHead>
                            <TableRow>
                              {Object.keys(uploadResult.preview[0]).map((key) => (
                                <TableCell key={key} sx={{ fontWeight: 'bold' }}>
                                  {key}
                                </TableCell>
                              ))}
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            {uploadResult.preview.map((row, index) => (
                              <TableRow key={index}>
                                {Object.values(row).map((value, cellIndex) => (
                                  <TableCell key={cellIndex}>
                                    {typeof value === 'number' 
                                      ? value.toFixed(2) 
                                      : String(value)
                                    }
                                  </TableCell>
                                ))}
                              </TableRow>
                            ))}
                          </TableBody>
                        </Table>
                      </TableContainer>
                    </AccordionDetails>
                  </Accordion>
                )}

                {/* Validation Issues */}
                {uploadResult.validation.issues && uploadResult.validation.issues.length > 0 && (
                  <Accordion>
                    <AccordionSummary expandIcon={<ExpandMore />}>
                      <Typography variant="h6" color="error">
                        Validation Issues ({uploadResult.validation.issues.length} shown)
                      </Typography>
                    </AccordionSummary>
                    <AccordionDetails>
                      <Box>
                        {uploadResult.validation.issues.map((issue, index) => (
                          <Alert key={index} severity="warning" sx={{ mb: 1 }}>
                            <Typography variant="subtitle2">
                              Row {issue.row}:
                            </Typography>
                            <ul style={{ margin: 0, paddingLeft: 20 }}>
                              {issue.issues.map((problem, i) => (
                                <li key={i}>{problem}</li>
                              ))}
                            </ul>
                          </Alert>
                        ))}
                      </Box>
                    </AccordionDetails>
                  </Accordion>
                )}
              </Box>
            )}

            {/* Required Columns Info */}
            {!uploadResult.success && uploadResult.required_columns && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Required Columns:
                </Typography>
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                  {uploadResult.required_columns.map((col) => (
                    <Chip key={col} label={col} color="primary" size="small" />
                  ))}
                </Box>
                {uploadResult.uploaded_columns && (
                  <Box sx={{ mt: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Your File Columns:
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {uploadResult.uploaded_columns.map((col) => (
                        <Chip 
                          key={col} 
                          label={col} 
                          color={uploadResult.required_columns.includes(col) ? 'success' : 'error'}
                          size="small" 
                        />
                      ))}
                    </Box>
                  </Box>
                )}
              </Box>
            )}
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default DataUploadComponent;
