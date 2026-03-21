import React, { useEffect, useState } from 'react';
import Pagination from '@mui/material/Pagination';
import { Box, Stack, Typography } from '@mui/material';

import { exerciseOptions, fetchData } from '../utils/fetchData';
import ExerciseCard from './ExerciseCard';
import Loader from './Loader';

const Exercises = ({ exercises, setExercises, bodyPart }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [exercisesPerPage] = useState(9);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  // 9 exerciseCards per page

  useEffect(() => {
    const fetchExercisesData = async () => {
      try {
        setIsLoading(true);
        setError('');
        let exercisesData = [];

        if (bodyPart === 'all') {
          exercisesData = await fetchData('https://exercisedb.p.rapidapi.com/exercises', exerciseOptions);
        } else {
          exercisesData = await fetchData(`https://exercisedb.p.rapidapi.com/exercises/bodyPart/${bodyPart}`, exerciseOptions);
        }

        setExercises(exercisesData);
      } catch (err) {
        console.error('Error fetching exercises:', err);
        setError('Failed to load exercises. Please check your API key.');
        setExercises([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExercisesData();
  }, [bodyPart, setExercises]);

  // Pagination
  const indexOfLastExercise = currentPage * exercisesPerPage;
  const indexOfFirstExercise = indexOfLastExercise - exercisesPerPage;
  const currentExercises = exercises.slice(indexOfFirstExercise, indexOfLastExercise);

  const paginate = (event, value) => {
    setCurrentPage(value);

    window.scrollTo({ top: 1800, behavior: 'smooth' });
  };

  if (isLoading) {
    return <Loader />;
  }

  if (error) {
    return (
      <Box sx={{ mt: { lg: '109px', xs: '50px' }, p: '20px' }}>
        <Typography variant="h4" color="error" sx={{ fontSize: { lg: '44px', xs: '30px' }, mb: '46px' }}>
          {error}
        </Typography>
      </Box>
    );
  }

  if (currentExercises.length === 0) {
    return (
      <Box sx={{ mt: { lg: '109px', xs: '50px' }, p: '20px' }}>
        <Typography variant="h4" sx={{ fontSize: { lg: '44px', xs: '30px' }, mb: '46px' }}>
          No exercises found for this category.
        </Typography>
      </Box>
    );
  }

  return (
    <Box id="exercises" sx={{ mt: { lg: '109px', xs: '50px' }, p: '20px' }}>

      <Typography variant="h4" fontWeight="bold" sx={{ fontSize: { lg: '44px', xs: '30px' } }} mb="46px">
        Showing Results
      </Typography>

      <Stack direction="row" sx={{ gap: { lg: '107px', xs: '50px' } }} flexWrap="wrap" justifyContent="center">
        {currentExercises.map((exercise, idx) => (
          <ExerciseCard key={idx} exercise={exercise} />
        ))}
      </Stack>

      <Stack sx={{ mt: { lg: '114px', xs: '70px' } }} alignItems="center">
        {exercises.length > 9 && (
          <Pagination
            color="standard"
            shape="rounded"
            defaultPage={1}
            count={Math.ceil(exercises.length / exercisesPerPage)}
            page={currentPage}
            onChange={paginate}
            size="large"
          />
        )}
      </Stack>

    </Box>
  );
};

export default Exercises;

