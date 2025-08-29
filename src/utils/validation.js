import * as yup from 'yup';

export const personSchema = yup.object().shape({
  name: yup.string().required('Name is required'),
  role: yup.string().required('Role is required'),
  contact: yup.string().required('Contact is required'),
  staffNo: yup.string().required('Staff No. is required'),
  address: yup.string().required('Address is required'),
});

export const incidentSchema = yup.object().shape({
  ticketNumber: yup.string().required(),
  employeeId: yup.string().required('Employee ID is required'),
  name: yup.string().required('Name is required'),
  emiratesId: yup.string().required('Emirates ID is required'),
  orgUnitCode: yup.string().required('Organizational Unit code is required'),
  orgUnitName: yup.string().required('Organizational Unit name is required'),
  sponsorCompanyCode: yup.string().required('Sponsor Company Code is required'),
  sponsorCompanyName: yup.string().required('Sponsor Company Name is required'),
  department: yup.string().required('Department is required'),

  categories: yup.array().of(yup.string()).min(1, 'Pick at least one'), // Near Miss, etc.
  incidentType: yup.string().oneOf(['Incident', 'Near Miss', 'Other']).required('Incident type is required'),

  date: yup.string().required('Date is required'),
  time: yup.string().required('Time is required'),
  location: yup.string().required('Location is required'),
  description: yup.string().required('What happened is required'),

  imageUris: yup.array().of(yup.string()).max(5, 'Max 5 images'),

  witnesses: yup.array().of(personSchema),
  involved: yup.array().of(personSchema),

  injuryType: yup.string().when('incidentType', {
    is: (val) => val === 'Near Miss',
    then: (schema) => schema.oneOf(['N/A']).required('Set to N/A for Near Miss'),
    otherwise: (schema) => schema.required('Injury/illness/disease is required'),
  }),

  treatment: yup.object().shape({
    type: yup.string().oneOf(['First Aid', 'Hospital Treatment', 'Other', 'N/A']).required('Treatment is required'),
    details: yup.string().when('type', {
      is: 'Other',
      then: (schema) => schema.required('Provide details'),
      otherwise: (schema) => schema.optional(),
    }),
  }).when('incidentType', {
    is: (val) => val === 'Near Miss',
    then: (schema) => schema.shape({
      type: yup.string().oneOf(['N/A']).required('Set to N/A for Near Miss'),
      details: yup.string().optional(),
    }),
  }),

  backToWork: yup.boolean().required(),
  absenceDuration: yup.object().shape({
    value: yup.number().typeError('Duration must be a number'),
    unit: yup.string().oneOf(['hours', 'days']).required('Unit required'),
  }).when('backToWork', {
    is: false,
    then: (schema) => schema.shape({
      value: yup.number().typeError('Duration must be a number').required('Duration required'),
      unit: yup.string().oneOf(['hours', 'days']).required('Unit required'),
    }).required('Duration is required when not back to work'),
    otherwise: (schema) => schema.optional(),
  }),

  reporter: personSchema.required('Reporter details are required'),
  dateCompleted: yup.string().required('Date completed is required'),
});
