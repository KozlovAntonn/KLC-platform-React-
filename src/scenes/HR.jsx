import React, { useState } from 'react';
import UserMenu from '../components/UserMenu';
import TickPlacementBars from './TickPlacementBars';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import InfoModal from '../components/InfoModal';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import {
  Avatar,
  Menu,
  MenuItem,
  Box,
  Grid,
  LinearProgress,
  Link,
  Typography,
  Paper,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow
} from '@mui/material';
import { KeyboardArrowDown } from '@mui/icons-material';
import PeopleIcon from '@mui/icons-material/People';
import { BarChart } from '@mui/x-charts/BarChart';

const HomePage = () => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

const [openSummaryModal, setOpenSummaryModal] = useState(false);
const [openRecommendationModal, setOpenRecommendationModal] = useState(false);
const [openStrengthsModal, setOpenStrengthsModal] = useState(false);
const [openGrowthModal, setOpenGrowthModal] = useState(false);
  
const strengths = [
  { label: 'Аккуратность', value: 95 },
  { label: 'Эмпатия', value: 78 },
  { label: 'Управление эмоциями других людей', value: 45 },
  { label: 'Дистанцирование', value: 22 },
  { label: 'Самовыражение', value: 31 },
  { label: 'Активизация силы воли', value: 67 },
];
  const chartData = [
    { name: 'Тайм-менеджмент', value: 50 },
    { name: 'Проджект', value: 46 },
    { name: 'Эмоции', value: 91 },
    { name: 'Поведение', value: 73 },
    { name: 'Мотивация', value: 38 },
    { name: 'Воля', value: 62 },
    { name: 'Активность', value: 11 },
    { name: 'Питание', value: 29 },
    { name: 'Релаксация', value: 84 }
  ];

  const valueFormatter = (value) => `${value}%`;

  const gradientBox = {
    background: 'linear-gradient(90deg, #6A5AE0 0%, #4821FF 100%)',
    color: '#fff',
    padding: '20px',
    borderRadius: '16px',
    boxShadow: '0px 4px 16px rgba(0,0,0,0.06)',
    flex: 1,
    minWidth: '150px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between'
  };

  return (
    <Box sx={{ padding: 4, backgroundColor: '#F4F7FE', minHeight: '80vh' }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography sx={{ fontFamily: 'Proxima Nova', fontSize: 32, fontWeight: 600, color: '#2B3674' }}>
        Доброе утро, Карен
      </Typography>
      <UserMenu />
      </Box>

<Box
  sx={{
    display: 'flex',
    gap: 2,
    mb: 4,
    flexWrap: 'nowrap',
  }}
>
  {/* Левая половина — селектор */}
  <Paper
    sx={{
      flex: 1,
      padding: 3,
      borderRadius: '16px',
      background: '#fff',
      boxShadow: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      minHeight: 100,
    }}
  >
    <Typography sx={{ fontSize: 16, fontWeight: 600, color: '#2B3674', mb: 2 }}>
      Выберите сотрудника или отдел
    </Typography>

    <select
      style={{
        width: '100%',
        padding: '10px 12px',
        borderRadius: '10px',
        border: '1px solid #E0E6F5',
        fontSize: '14px',
        color: '#1E1E4B',
        background: '#F9FAFB',
      }}
      defaultValue=""
    >
      <option value="" disabled>Выберите из списка</option>
      <option value="sales">Отдел продаж</option>
      <option value="marketing">Отдел маркетинга</option>
      <option value="ivanov">Иванов Иван</option>
      <option value="petrova">Петрова Светлана</option>
      <option value="smirnov">Смирнов Алексей</option>
      <option value="kuznetsova">Кузнецова Анна</option>
      <option value="dyakov">Дьяков Максим</option>
      <option value="sorokina">Сорокина Елена</option>
    </select>
  </Paper>

  {/* Правая половина — 2 разные карточки */}
  <Box
    sx={{
      flex: 1,
      display: 'flex',
      flexDirection: 'row',
      gap: 2,
      minHeight: 100,
    }}
  >

    {/* Фиолетовая карточка — время */}
    <Paper
      sx={{
        flex: 1,
        height: 'auto',
        padding: 2,
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #8B80F9 0%, #312EFB 100%)',
        boxShadow: 'none',
      }}
    >
      <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#fff', mb: 1 }}>
        Время прохождения
      </Typography>
      <Typography sx={{ fontWeight: 500, fontSize: 20, color: '#fff' }}>
        49 минут
      </Typography>
    </Paper>

    {/* Белая карточка — дата */}
    <Paper
      sx={{
        flex: 1,
        height: 'auto',
        padding: 2,
        borderRadius: '16px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        background: '#fff',
        boxShadow: 'none',
      }}
    >
      <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#A9B3D3', mb: 1 }}>
        Дата прохождения теста
      </Typography>
      <Typography sx={{ fontWeight: 500, fontSize: 20, color: '#1E1E4B' }}>
        21 мая
      </Typography>
    </Paper>
  </Box>
</Box>


      {/* Прямоугольники */}
<Box
  sx={{
    display: 'flex',
    justifyContent: 'space-between',
    gap: 1,
    mb: 4,
    flexWrap: 'nowrap',
  }}
>
  {/* Белая карточка с текстом */}
  <Paper
    sx={{
      width: 180,
      height: 80,
      padding: 2,
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      background: '#fff', 
      boxShadow: 'none', 
    }}
  >
    <Box>
      <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#A9B3D3' }}>
        Эмоциональный интеллект111
      </Typography>
      <Typography sx={{ fontWeight: 500, fontSize: 28, color: '#1E1E4B' }}>
        63%
      </Typography>
    </Box>
  </Paper>

    {/* Цветная карточка */}
  <Paper
    sx={{
      width: 180,
      height: 80,
      padding: 2,
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #8B80F9 0%, #312EFB 100%)',
      boxShadow: 'none', 
    }}
  >
    <Box>
      <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#fff' }}>
        Эмоциональный интеллект
      </Typography>
      <Typography sx={{ fontWeight: 500, fontSize: 28, color: '#fff' }}>
        63%
      </Typography>
    </Box>
  </Paper>

  {/* Белая карточка с иконкой */}
  <Paper
    sx={{
      width: 180,
      height: 80,
      padding: 2,
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      gap: 1,
      background: '#fff',
      boxShadow: 'none', 
    }}
  >
    <Box
      sx={{
        background: '#F5F7FB',
        borderRadius: '50%',
        width: 40,
        height: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <PeopleIcon sx={{ color: '#5F5CFF', fontSize: 20 }} />
    </Box>
    <Box>
      <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#A9B3D3' }}>
        Самолидерство
      </Typography>
      <Typography sx={{ fontWeight: 500, fontSize: 22, color: '#1E1E4B' }}>
        25%
      </Typography>
    </Box>
  </Paper>

  {/* Белая карточка с иконкой */}
  <Paper
    sx={{
      width: 180,
      height: 80,
      padding: 2,
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      gap: 1,
      background: '#fff',
      boxShadow: 'none', 
    }}
  >
    <Box
      sx={{
        background: '#F5F7FB',
        borderRadius: '50%',
        width: 40,
        height: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <PeopleIcon sx={{ color: '#5F5CFF', fontSize: 20 }} />
    </Box>
    <Box>
      <Typography sx={{ fontSize: 12, fontWeight: 500, color: '#A9B3D3' }}>
        Самолидерство
      </Typography>
      <Typography sx={{ fontWeight: 500, fontSize: 22, color: '#1E1E4B' }}>
        25%
      </Typography>
    </Box>
  </Paper>

  {/* Цветная карточка */}
  <Paper
    sx={{
      width: 180,
      height: 80,
      padding: 2,
      borderRadius: '16px',
      display: 'flex',
      alignItems: 'center',
      background: 'linear-gradient(135deg, #8B80F9 0%, #312EFB 100%)',
      boxShadow: 'none', 
    }}
  >
    <Box>
      <Typography sx={{ fontSize: 12, fontWeight: 600, color: '#fff' }}>
        Эмоциональный интеллект
      </Typography>
      <Typography sx={{ fontWeight: 500, fontSize: 28, color: '#fff' }}>
        63%
      </Typography>
    </Box>
  </Paper>
</Box>

<Box sx={{ display: 'flex', gap: 2, flexWrap: 'nowrap', alignItems: 'stretch' }}>
        <Paper
  sx={{
    flex: 1,
    borderRadius: '16px',
    padding: 4,
    boxShadow: 'none',
    minHeight: 'auto',      // Автоматическая высота
  }}
>
          <Typography variant="h6" gutterBottom sx={{
          fontSize: 22,
          fontFamily: 'Proxima Nova',
          fontWeight: 700,
          color: '#1E1E4B',
          mb: 2,
          maxWidth: '90%',       // Ограничение ширины
          lineHeight: 1.4,       // Более плотный текст
        }}>
            Краткий вывод
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#1E1E4B', maxWidth: '80%', mb: 2 }}>
            Вы обладаете высокой аккуратностью и эмпатией, что позволяет вам успешно управлять эмоциями других людей и достигать целей.
          </Typography>
          <Link onClick={() => setOpenSummaryModal(true)} underline="always" sx={{ fontSize: 14, color: '#4318FF', fontWeight: 500, cursor: 'pointer' }}>
          Подробнее
        </Link>

        </Paper>

        <Paper
  sx={{
    flex: 1,
    borderRadius: '16px',
    padding: 4,             // Было 3 — стало меньше
    boxShadow: 'none',
    minHeight: 'auto',      // Автоматическая высота
  }}
>
          <Typography variant="h6" gutterBottom sx={{ fontWeight: 700 }}>
            Рекомендации
          </Typography>
          <Typography sx={{ fontSize: 14, color: '#1E1E4B', maxWidth: '80%',mb: 2 }}>
            Обратите внимание на зоны роста, такие как самовыражение и дистанцирование — развитие этих навыков усилит вашу эффективность.
          </Typography>
          <Link onClick={() => setOpenRecommendationModal(true)} underline="always" sx={{ fontSize: 14, color: '#4318FF', fontWeight: 500, cursor: 'pointer' }}>
          Подробнее
        </Link>

        </Paper>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'nowrap', mt: 4, mb: 4 }}>
        <Paper sx={{ flex: 2, borderRadius: '16px', padding: 3, boxShadow: 'none' }}>
          {/* Верхняя панель со стрелками */}
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
      <Typography variant="h6" gutterBottom sx={{
          fontSize: 22,
          fontFamily: 'Proxima Nova',
          fontWeight: 700,
          color: '#1E1E4B',
          maxWidth: '90%',       // Ограничение ширины
          lineHeight: 1.4,       // Более плотный текст
        }}>
              Детали
            </Typography>
      <Box>
        <IconButton size="small" sx={{ color: '#4318FF' }}>
          <ChevronLeftIcon />
        </IconButton>
        <IconButton size="small" sx={{ color: '#4318FF' }}>
          <ChevronRightIcon />
        </IconButton>
      </Box>
    </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
            {strengths.map(({ label, value }) => (
              <Box key={label} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontSize: 14, color: '#1E1E4B' }}>{label}</Typography>
                  <Typography sx={{ fontSize: 14, color: '#1E1E4B' }}>{value}%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={value}
                  sx={{ height: 30, borderRadius: 8, backgroundColor: '#F0F2FA', '& .MuiLinearProgress-bar': { backgroundColor: '#5D5FEF' } }}
                />
              </Box>
            ))}
          </Box>
        </Paper>
      </Box>

      <Box sx={{ display: 'flex', gap: 2, flexWrap: 'nowrap', alignItems: 'stretch' }}>
        <Paper sx={{ flex: 1, borderRadius: '16px', padding: 3, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'none' }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', flexGrow: 1, justifyContent: 'space-between' }}>
            <Typography variant="h6" gutterBottom sx={{
          fontSize: 22,
          fontFamily: 'Proxima Nova',
          fontWeight: 700,
          color: '#1E1E4B',
          mb: 2,
          maxWidth: '90%',       // Ограничение ширины
          lineHeight: 1.4,       // Более плотный текст
        }}>
              Сильные стороны
            </Typography>
            {strengths.map(({ label, value }) => (
              <Box key={label} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontSize: 14, color: '#1E1E4B' }}>{label}</Typography>
                  <Typography sx={{ fontSize: 14, color: '#1E1E4B' }}>{value}%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={value}
                  sx={{ height: 4, borderRadius: 8, backgroundColor: '#F0F2FA', '& .MuiLinearProgress-bar': { backgroundColor: '#5D5FEF' } }}
                />
              </Box>
              
            ))}
          </Box>
          <Link onClick={() => setOpenStrengthsModal(true)} underline="always" sx={{ fontSize: 14, color: '#4318FF', fontWeight: 500, cursor: 'pointer' }}>
          Подробнее
        </Link>

        </Paper>

        <Paper
          elevation={1}
          sx={{ flex: 1, borderRadius: '16px', padding: 3, minHeight: 320, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'none' }}
        >
          <Typography variant="h6" gutterBottom sx={{
          fontSize: 22,
          fontFamily: 'Proxima Nova',
          fontWeight: 700,
          color: '#1E1E4B',
          mb: 2,
          maxWidth: '90%',       // Ограничение ширины
          lineHeight: 1.4,       // Более плотный текст
        }}>
            Зоны роста
          </Typography>
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', flex: 1 }}>
            {strengths.map(({ label, value }) => (
              <Box key={label} sx={{ mb: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography sx={{ fontSize: 14, color: '#1E1E4B' }}>{label}</Typography>
                  <Typography sx={{ fontSize: 14, color: '#1E1E4B' }}>{value}%</Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={value}
                  sx={{ height: 4, borderRadius: 8, backgroundColor: '#F0F2FA', '& .MuiLinearProgress-bar': { backgroundColor: '#5D5FEF' } }}
                />
              </Box>
            ))}
          </Box>
          <Link onClick={() => setOpenGrowthModal(true)} underline="always" sx={{ fontSize: 14, color: '#4318FF', fontWeight: 500, cursor: 'pointer' }}>
          Подробнее
        </Link>

        </Paper>
      </Box>

<InfoModal
  open={openSummaryModal}
  onClose={() => setOpenSummaryModal(false)}
  title="Краткий вывод"
  content="Полный текст краткого вывода для пользователя. Здесь можно описать результаты и интерпретации более подробно."
/>

<InfoModal
  open={openRecommendationModal}
  onClose={() => setOpenRecommendationModal(false)}
  title="Рекомендации"
  content="Здесь находятся расширенные рекомендации по улучшению навыков и зон роста."
/>

<InfoModal
  open={openStrengthsModal}
  onClose={() => setOpenStrengthsModal(false)}
  title="Сильные стороны"
  content="Расширенное описание сильных сторон, с объяснением как они влияют на поведение и успех."
/>

<InfoModal
  open={openGrowthModal}
  onClose={() => setOpenGrowthModal(false)}
  title="Зоны роста"
  content="Подробная информация о зонах роста и советы по их развитию."
/>

</Box>
);
};

export default HomePage;