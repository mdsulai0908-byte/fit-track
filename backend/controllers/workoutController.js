import Workout from '../models/Workout.js';

export const getWorkouts = async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.user._id }).sort({ date: -1 });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createWorkout = async (req, res) => {
  try {
    const { workoutName, duration, caloriesBurned, date, notes } = req.body;

    const workout = new Workout({
      userId: req.user._id,
      workoutName,
      duration,
      caloriesBurned,
      date: date || Date.now(),
      notes,
    });

    const createdWorkout = await workout.save();
    res.status(201).json(createdWorkout);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateWorkout = async (req, res) => {
  try {
    const { workoutName, duration, caloriesBurned, date, notes } = req.body;
    const workout = await Workout.findById(req.params.id);

    if (workout) {
      if (workout.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      workout.workoutName = workoutName || workout.workoutName;
      workout.duration = duration || workout.duration;
      workout.caloriesBurned = caloriesBurned || workout.caloriesBurned;
      workout.date = date || workout.date;
      workout.notes = notes || workout.notes;

      const updatedWorkout = await workout.save();
      res.json(updatedWorkout);
    } else {
      res.status(404).json({ message: 'Workout not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteWorkout = async (req, res) => {
  try {
    const workout = await Workout.findById(req.params.id);

    if (workout) {
      if (workout.userId.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }
      
      await workout.deleteOne();
      res.json({ message: 'Workout removed' });
    } else {
      res.status(404).json({ message: 'Workout not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
