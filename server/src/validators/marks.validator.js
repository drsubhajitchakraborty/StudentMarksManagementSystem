import Joi from "joi";

export const uploadMarksValidator = Joi.object({
  studentId: Joi.string().required(),
  subjectId: Joi.string().required(),

  marks: Joi.object({
    theory: Joi.number().min(0).max(100).required(),
    practical: Joi.number().min(0).max(100).required(),
    assignment: Joi.number().min(0).max(100).required(),
  }).required(),

  examType: Joi.string()
    .valid("Mid-term", "Final")
    .required(),

  academicYear: Joi.string().required(),
});

export const updateMarksValidator = Joi.object({
  marks: Joi.object({
    theory: Joi.number().min(0).max(100).optional(),
    practical: Joi.number().min(0).max(100).optional(),
    assignment: Joi.number().min(0).max(100).optional(),
  }).required(),
});
