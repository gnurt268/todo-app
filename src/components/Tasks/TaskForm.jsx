import React, { useState } from 'react';
import { useApp } from '../../contexts/AppContext';
import { CATEGORIES, PRIORITIES } from '../../utils/constants';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import TextField from '@mui/material/TextField';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Button from '@mui/material/Button';

const TaskForm = ({ task, onClose }) => {
  const { addTask, updateTask } = useApp();
  const isEdit = !!task;

  const [formData, setFormData] = useState({
    text: task?.text || '',
    category: task?.category || 'personal',
    priority: task?.priority || 'medium',
  });

  const handleChange = (field) => (e) => {
    setFormData(prev => ({ ...prev, [field]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.text.trim()) return;

    if (isEdit) {
      updateTask(task.id, formData);
    } else {
      addTask(formData);
    }
    onClose();
  };

  return (
    <Dialog open onClose={onClose} maxWidth="sm" fullWidth>
      <form onSubmit={handleSubmit}>
        <DialogTitle>{isEdit ? '✏️ Sửa công việc' : '➕ Thêm công việc'}</DialogTitle>

        <DialogContent>
          <div className="space-y-4 pt-2">
            <TextField
              label="Tên công việc"
              value={formData.text}
              onChange={handleChange('text')}
              fullWidth
              required
              autoFocus
            />

            <FormControl fullWidth>
              <InputLabel>Danh mục</InputLabel>
              <Select value={formData.category} onChange={handleChange('category')} label="Danh mục">
                {CATEGORIES.map(cat => (
                  <MenuItem key={cat.id} value={cat.id}>
                    {cat.icon} {cat.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl fullWidth>
              <InputLabel>Độ ưu tiên</InputLabel>
              <Select value={formData.priority} onChange={handleChange('priority')} label="Độ ưu tiên">
                {PRIORITIES.map(pri => (
                  <MenuItem key={pri.id} value={pri.id}>
                    <span className="flex items-center gap-2">
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: pri.color }} />
                      {pri.name} (+{pri.points} điểm)
                    </span>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </div>
        </DialogContent>

        <DialogActions>
          <Button onClick={onClose}>Hủy</Button>
          <Button type="submit" variant="contained" disabled={!formData.text.trim()}>
            {isEdit ? 'Cập nhật' : 'Thêm'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default TaskForm;