import { useState } from 'react';
import { MAX_FILE_SIZE_BYTES, MIN_FILE_SIZE_BYTES, COST_PER_BYTE, bytesToKB, cleanBase64 } from '../pages/CreateNft/createNft.constants';

export const useFileUpload = () => {
  const [preview, setPreview] = useState<string>('');
  const [fileSize, setFileSize] = useState<number>(0);
  const [uploadCost, setUploadCost] = useState<number>(0);

  const calculateUploadCost = (size: number) => {
    const cost = size * COST_PER_BYTE;
    setUploadCost(cost);
    return cost;
  };

  const reset = () => {
    setPreview('');
    setFileSize(0);
    setUploadCost(0);
  };

  const getUploadProps = (onChange: (base64: string) => void) => ({
    accept: 'image/png',
    maxCount: 1,
    beforeUpload: (file: File) => {
      const isPNG = file.type === 'image/png';
      if (!isPNG) {
        return false;
      }

      if (file.size > MAX_FILE_SIZE_BYTES || file.size < MIN_FILE_SIZE_BYTES) {
        return false;
      }

      setFileSize(file.size);
      calculateUploadCost(file.size);

      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        setPreview(result);
        onChange(cleanBase64(result));
      };

      return false;
    },
    onRemove: () => {
      reset();
      onChange('');
    }
  });

  return {
    preview,
    fileSize,
    uploadCost,
    getUploadProps,
    reset,
    sizeLimits: {
      min: bytesToKB(MIN_FILE_SIZE_BYTES),
      max: bytesToKB(MAX_FILE_SIZE_BYTES)
    }
  };
};