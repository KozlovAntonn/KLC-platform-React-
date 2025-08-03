import React, { useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Avatar,
  Button,
  Modal,
  TextField,
  IconButton,
  Input,
  Stack
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

const Settings = () => {
  const [openEditAvatar, setOpenEditAvatar] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);
  const [avatar, setAvatar] = useState('https://i.pravatar.cc/100');

  const [formData, setFormData] = useState({
    name: 'Карен Смирнов',
    age: '39 лет',
    position: 'Руководитель отдела логистики',
    city: 'Москва',
    email: 'smirno@rambler.ru',
    phone: '+79221344444',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setAvatar(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveAvatar = () => {
    setAvatar('');
  };

  const handleCloseEditAvatar = () => setOpenEditAvatar(false);
  const handleCloseEditProfile = () => setOpenEditProfile(false);

  return (
    <Box sx={{ padding: 4, backgroundColor: '#F4F7FE', minHeight: '100vh' }}>
      {/* Заголовок */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography sx={{ fontFamily: 'Proxima Nova', fontSize: 32, fontWeight: 600, color: '#2B3674' }}>
          Профиль
        </Typography>
      </Box>

      {/* Профиль */}
      <Paper sx={{ display: 'flex', alignItems: 'center', padding: 3, borderRadius: '16px', mb: 4, boxShadow: 'none', position: 'relative' }}>
        <Box sx={{ mr: 2 }}>
          <Avatar
            src={avatar}
            alt="User Avatar"
            sx={{ width: 64, height: 64 }}
          />
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>{formData.name}</Typography>
          <Typography sx={{ color: '#A0AEC0' }}>{formData.email}</Typography>
        </Box>
        <Box sx={{ marginLeft: 'auto' }}>
          <Button variant="outlined" size="small" onClick={() => setOpenEditProfile(true)}>Изменить</Button>
        </Box>
      </Paper>

      {/* Информация профиля */}
      <Paper sx={{ padding: 4, borderRadius: '16px', boxShadow: 'none' }}>
        <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
          Profile Information
        </Typography>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Имя:</Typography>
            <Typography sx={{ color: '#4A5568' }}>{formData.name}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Возраст:</Typography>
            <Typography sx={{ color: '#4A5568' }}>{formData.age}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Должность:</Typography>
            <Typography sx={{ color: '#4A5568' }}>{formData.position}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Город:</Typography>
            <Typography sx={{ color: '#4A5568' }}>{formData.city}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Email:</Typography>
            <Typography sx={{ color: '#4A5568' }}>{formData.email}</Typography>
          </Box>
          <Box>
            <Typography variant="body2" sx={{ fontWeight: 600 }}>Телефон:</Typography>
            <Typography sx={{ color: '#4A5568' }}>{formData.phone}</Typography>
          </Box>
        </Box>
      </Paper>

      {/* Модальное окно редактирования ПРОФИЛЯ с управлением аватаром */}
      <Modal open={openEditProfile} onClose={handleCloseEditProfile}>
        <Paper sx={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 400, p: 4, borderRadius: '16px' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
            <Typography variant="h6">Редактировать профиль</Typography>
            <IconButton onClick={handleCloseEditProfile}><CloseIcon /></IconButton>
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <Avatar
              src={avatar}
              alt="User Avatar"
              sx={{ width: 100, height: 100, mx: 'auto' }}
            />
            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2 }}>
              <Button component="label" variant="outlined">
                Выбрать другое фото
                <Input type="file" sx={{ display: 'none' }} onChange={handleAvatarChange} />
              </Button>
              <Button variant="outlined" color="error" onClick={handleRemoveAvatar}>
                Удалить
              </Button>
            </Box>
            <TextField label="Имя" name="name" value={formData.name} onChange={handleChange} fullWidth />
            <TextField label="Возраст" name="age" value={formData.age} onChange={handleChange} fullWidth />
            <TextField label="Должность" name="position" value={formData.position} onChange={handleChange} fullWidth />
            <TextField label="Город" name="city" value={formData.city} onChange={handleChange} fullWidth />
            <TextField label="Email" name="email" value={formData.email} onChange={handleChange} fullWidth />
            <TextField label="Телефон" name="phone" value={formData.phone} onChange={handleChange} fullWidth />
            <Button variant="contained" onClick={handleCloseEditProfile}>Сохранить</Button>
          </Box>
        </Paper>
      </Modal>
    </Box>
  );
};

export default Settings;