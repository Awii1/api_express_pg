import {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
} from '../models/studentsModel.js';

export const getStudents = async (req, res) => {
  try {
    const students = await getAllStudents();
    res.json(students);
  } catch (error) {
    res.status(500).json({ message: 'Error retrieving data' });
  }
};

export const getStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const student = await getStudentById(id);
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (error) {
    console.error('Error fetching student:', error); // Tambahkan baris ini
    res.status(500).json({ message: 'Error fetching student' });
  }
};

export const addStudent = async (req, res) => {
  try {
    const { name, major, age } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });
    const newStudent = await createStudent(name, major ?? null, age ?? null);
    res.status(201).json(newStudent);
  } catch (error) {
    res.status(500).json({ message: 'Error creating student' });
  }
};

export const editStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, major, age } = req.body;
    if (!name) return res.status(400).json({ message: 'Name is required' });
    const updatedStudent = await updateStudent(id, name, major ?? null, age ?? null);
    if (!updatedStudent) return res.status(404).json({ message: 'Student not found' });
    res.json(updatedStudent);
  } catch (error) {
    res.status(500).json({ message: 'Error updating student' });
  }
};

export const removeStudent = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await deleteStudent(id);
    if (!deleted) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting student' });
  }
};