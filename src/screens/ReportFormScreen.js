
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Pressable, Alert, StyleSheet, ActivityIndicator, SafeAreaView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { incidentSchema } from '../utils/validation';
import { generateTicket } from '../utils/generateTicket';
import FormInput from '../components/FormInput';
import MultiCheckbox from '../components/MultiCheckbox';
import DatePickerField from '../components/DatePickerField';
import ImagePickerField from '../components/ImagePickerField';
import PersonFields from '../components/PersonFields';
import Select from '../components/Select';
import Checkbox from 'expo-checkbox';
import { createIncident } from '../services/firestore';
import { uploadImages, validateCloudinaryConfig } from '../services/cloudinary';

const CATEGORY_OPTIONS = [
  'Near Miss', 'Property Damage', 'Fire & Explosion', 'Lost Time Injury',
  'Restricted Work Day', 'Medical Treatment Case', 'Other'
];

const TREATMENT_OPTIONS = [
  { label: 'First Aid', value: 'First Aid' },
  { label: 'Hospital Treatment', value: 'Hospital Treatment' },
  { label: 'Other', value: 'Other' },
  { label: 'N/A', value: 'N/A' },
];

const INCIDENT_TYPES = [
  { label: 'Incident', value: 'Incident' },
  { label: 'Near Miss', value: 'Near Miss' },
  { label: 'Other', value: 'Other' },
];

const getDefaultValues = () => ({
  ticketNumber: generateTicket(),
  employeeId: '',
  name: '',
  emiratesId: '',
  orgUnitCode: '',
  orgUnitName: '',
  sponsorCompanyCode: '',
  sponsorCompanyName: '',
  department: '',
  categories: [],
  incidentType: 'Incident',
  date: new Date().toISOString(),
  time: new Date().toISOString(),
  location: '',
  description: '',
  injuryType: '',
  treatment: { type: 'First Aid', details: '' },
  backToWork: true,
  absenceDuration: { value: undefined, unit: 'days' },
  reporter: { name: '', role: '', contact: '', staffNo: '', address: '' },
  dateCompleted: new Date().toISOString(),
  imageUris: [],
});

export default function ReportFormScreen() {
  const [imageUris, setImageUris] = useState([]);
  const [witnesses, setWitnesses] = useState([]);
  const [involved, setInvolved] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState('');

  const { control, handleSubmit, setValue, getValues, reset, formState: { errors } } = useForm({
    resolver: yupResolver(incidentSchema),
    defaultValues: getDefaultValues()
  });

  useEffect(() => {
    
    try {
      validateCloudinaryConfig();
    } catch (error) {
      Alert.alert('Configuration Error', error.message);
    }
  }, []);

  useEffect(() => {
    setValue('imageUris', imageUris);
  }, [imageUris]);

  useEffect(() => {
    const type = getValues('incidentType');
    if (type === 'Near Miss') {
      setValue('injuryType', 'N/A');
      setValue('treatment', { type: 'N/A', details: '' });
    }
  }, [getValues('incidentType')]);

  const resetForm = () => {
    reset(getDefaultValues());
    setImageUris([]);
    setWitnesses([]);
    setInvolved([]);
    setUploadProgress('');
  };

  const onSubmit = async (values) => {
    if (isSubmitting) return; 
    
    setIsSubmitting(true);
    setUploadProgress('Preparing to upload...');

    try {
      const ticket = values.ticketNumber;
      
      let imageResults = [];
      
      if (imageUris.length > 0) {
        setUploadProgress(`Uploading ${imageUris.length} image(s) to Cloudinary...`);
        
        try {
          imageResults = await uploadImages(ticket, imageUris);
          setUploadProgress('Images uploaded successfully. Saving incident...');
        } catch (uploadError) {
          console.error('Image upload failed:', uploadError);
          Alert.alert(
            'Upload Warning',
            'Failed to upload some images. Do you want to continue without images?',
            [
              { text: 'Cancel', style: 'cancel' },
              { 
                text: 'Continue', 
                onPress: () => {
                  
                  imageResults = [];
                }
              }
            ]
          );
          setIsSubmitting(false);
          setUploadProgress('');
          return;
        }
      }

      
      const payload = {
        ...values,
        imageUrls: imageResults.map(result => result.url), 
        imageDetails: imageResults, 
        witnesses,
        involved,
      };

      setUploadProgress('Saving incident report...');
      await createIncident(payload);
      
      setUploadProgress('');
      Alert.alert(
        'Success', 
        'Incident saved successfully. Would you like to create another report?',
        [
          {
            text: 'Done',
            style: 'default',
            onPress: resetForm
          },
          {
            text: 'New Report',
            style: 'default',
            onPress: resetForm
          }
        ]
      );
      
    } catch (error) {
      console.error('Submit error:', error);
      setUploadProgress('');
      Alert.alert(
        'Error', 
        error.message || 'Failed to save incident. Please try again.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView>
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.header}>Incident Reporting Form</Text>

      {/* Upload Progress Indicator */}
      {isSubmitting && (
        <View style={styles.uploadProgress}>
          <ActivityIndicator size="small" color="#2563eb" />
          <Text style={styles.uploadText}>{uploadProgress}</Text>
        </View>
      )}

      <Controller
        control={control}
        name="ticketNumber"
        render={({ field: { value, onChange } }) => (
          <FormInput label="Ticket Number" value={value} onChangeText={onChange} />
        )}
      />

      <View style={styles.row}>
        <View style={styles.col}>
          <Controller control={control} name="employeeId" render={({ field: { value, onChange } }) => (
            <FormInput label="Employee ID" value={value} onChangeText={onChange} error={errors.employeeId?.message} />
          )} />
        </View>
        <View style={styles.col}>
          <Controller control={control} name="name" render={({ field: { value, onChange } }) => (
            <FormInput label="Name" value={value} onChangeText={onChange} error={errors.name?.message} />
          )} />
        </View>
      </View>

      <Controller control={control} name="emiratesId" render={({ field: { value, onChange } }) => (
        <FormInput label="Emirates ID" value={value} onChangeText={onChange} error={errors.emiratesId?.message} />
      )} />

      <Text style={styles.subHeader}>Organizational Unit</Text>
      <View style={styles.row}>
        <View style={styles.col}>
          <Controller control={control} name="orgUnitCode" render={({ field: { value, onChange } }) => (
            <FormInput label="Code" value={value} onChangeText={onChange} error={errors.orgUnitCode?.message} />
          )} />
        </View>
        <View style={styles.col}>
          <Controller control={control} name="orgUnitName" render={({ field: { value, onChange } }) => (
            <FormInput label="Name" value={value} onChangeText={onChange} error={errors.orgUnitName?.message} />
          )} />
        </View>
      </View>

      <Text style={styles.subHeader}>Sponsor Company</Text>
      <View style={styles.row}>
        <View style={styles.col}>
          <Controller control={control} name="sponsorCompanyCode" render={({ field: { value, onChange } }) => (
            <FormInput label="Code" value={value} onChangeText={onChange} error={errors.sponsorCompanyCode?.message} />
          )} />
        </View>
        <View style={styles.col}>
          <Controller control={control} name="sponsorCompanyName" render={({ field: { value, onChange } }) => (
            <FormInput label="Name" value={value} onChangeText={onChange} error={errors.sponsorCompanyName?.message} />
          )} />
        </View>
      </View>

      <Controller control={control} name="department" render={({ field: { value, onChange } }) => (
        <FormInput label="Department" value={value} onChangeText={onChange} error={errors.department?.message} />
      )} />

      <Controller control={control} name="categories" render={({ field: { value, onChange } }) => (
        <MultiCheckbox label="What are you reporting?" options={CATEGORY_OPTIONS} values={value} onChange={onChange} error={errors.categories?.message} />
      )} />

      <Controller control={control} name="incidentType" render={({ field: { value, onChange } }) => (
        <Select label="Is this an Incident / Near Miss / Other" selectedValue={value} onValueChange={onChange} items={INCIDENT_TYPES} error={errors.incidentType?.message} />
      )} />

      <Controller control={control} name="date" render={({ field: { value, onChange } }) => (
        <DatePickerField label="When did it happen? (Date)" value={value} onChange={onChange} mode="date" error={errors.date?.message} />
      )} />
      <Controller control={control} name="time" render={({ field: { value, onChange } }) => (
        <DatePickerField label="What time did it happen?" value={value} onChange={onChange} mode="time" error={errors.time?.message} />
      )} />

      <Controller control={control} name="location" render={({ field: { value, onChange } }) => (
        <FormInput label="Where did it happen? (specific location)" multiline value={value} onChangeText={onChange} error={errors.location?.message} />
      )} />
      <Controller control={control} name="description" render={({ field: { value, onChange } }) => (
        <FormInput label="What happened? (narrative)" multiline value={value} onChangeText={onChange} error={errors.description?.message} />
      )} />

      <ImagePickerField 
        label="Images (jpg/png)" 
        imageUris={imageUris} 
        setImageUris={setImageUris} 
        limit={5} 
      />

      <PersonFields title="Details of Witnesses" people={witnesses} setPeople={setWitnesses} />
      <PersonFields title="Who was involved?" people={involved} setPeople={setInvolved} />

      <Controller control={control} name="injuryType" render={({ field: { value, onChange } }) => (
        <FormInput label="Type of injury/illness/disease (use 'N/A' for near miss)" value={value} onChangeText={onChange} error={errors.injuryType?.message} />
      )} />

      <Text style={styles.subHeader}>Treatment</Text>
      <Controller control={control} name="treatment.type" render={({ field: { value, onChange } }) => (
        <Select label="Treatment Provided" selectedValue={value} onValueChange={onChange} items={TREATMENT_OPTIONS} />
      )} />
      <Controller control={control} name="treatment.details" render={({ field: { value, onChange } }) => (
        <FormInput label="If Other, provide details" value={value} onChangeText={onChange} />
      )} />

      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Text style={{ marginRight: 8 }}>Did the injured person go straight back to work?</Text>
        <Controller control={control} name="backToWork" render={({ field: { value, onChange } }) => (
          <Checkbox value={value} onValueChange={onChange} />
        )} />
      </View>

      <Text style={styles.subHeader}>If No - duration of absence</Text>
      <View style={styles.row}>
        <View style={styles.col}>
          <Controller control={control} name="absenceDuration.value" render={({ field: { value, onChange } }) => (
            <FormInput label="Duration" keyboardType="numeric" value={value?.toString() || ''} onChangeText={(t) => onChange(t.replace(/[^0-9.]/g, ''))} error={errors.absenceDuration?.value?.message} />
          )} />
        </View>
        <View style={styles.col}>
          <Controller control={control} name="absenceDuration.unit" render={({ field: { value, onChange } }) => (
            <Select label="Unit" selectedValue={value} onValueChange={onChange} items={[{ label: 'hours', value: 'hours' }, { label: 'days', value: 'days' }]} />
          )} />
        </View>
      </View>

      <Text style={styles.subHeader}>Reporter Details</Text>
      <Controller control={control} name="reporter.name" render={({ field: { value, onChange } }) => (
        <FormInput label="Username" value={value} onChangeText={onChange} error={errors.reporter?.name?.message} />
      )} />
      <Controller control={control} name="reporter.role" render={({ field: { value, onChange } }) => (
        <FormInput label="Role" value={value} onChangeText={onChange} error={errors.reporter?.role?.message} />
      )} />
      <Controller control={control} name="reporter.contact" render={({ field: { value, onChange } }) => (
        <FormInput label="Contact" value={value} onChangeText={onChange} error={errors.reporter?.contact?.message} />
      )} />
      <Controller control={control} name="reporter.staffNo" render={({ field: { value, onChange } }) => (
        <FormInput label="Staff No." value={value} onChangeText={onChange} error={errors.reporter?.staffNo?.message} />
      )} />
      <Controller control={control} name="reporter.address" render={({ field: { value, onChange } }) => (
        <FormInput label="Address" value={value} onChangeText={onChange} error={errors.reporter?.address?.message} />
      )} />

      <Controller control={control} name="dateCompleted" render={({ field: { value, onChange } }) => (
        <DatePickerField label="Date form completed" value={value} onChange={onChange} mode="date" error={errors.dateCompleted?.message} />
      )} />

      <View style={styles.buttonContainer}>
        <Pressable 
          onPress={handleSubmit(onSubmit)} 
          style={[styles.submit, isSubmitting && styles.submitDisabled]}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <View style={styles.submitContent}>
              <ActivityIndicator size="small" color="white" />
              <Text style={styles.submitText}>Submitting...</Text>
            </View>
          ) : (
            <Text style={styles.submitText}>Submit Incident</Text>
          )}
        </Pressable>
        
        <Pressable 
          onPress={resetForm} 
          style={[styles.resetButton, isSubmitting && styles.buttonDisabled]}
          disabled={isSubmitting}
        >
          <Text style={styles.resetText}>Clear Form</Text>
        </Pressable>
      </View>

      <View style={{ height: 30 }} />
    </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: '#f8fafc' },
  header: { fontSize: 20, fontWeight: '800', marginBottom: 12 },
  subHeader: { fontSize: 16, fontWeight: '700', marginVertical: 8 },
  row: { flexDirection: 'row', gap: 12 },
  col: { flex: 1 },
  buttonContainer: { gap: 12 },
  submit: { 
    backgroundColor: '#16a34a', 
    padding: 14, 
    borderRadius: 10,
    alignItems: 'center'
  },
  submitDisabled: {
    backgroundColor: '#9ca3af'
  },
  submitContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8
  },
  submitText: { 
    color: 'white', 
    fontWeight: '700', 
    textAlign: 'center' 
  },
  resetButton: { 
    backgroundColor: '#ef4444', 
    padding: 14, 
    borderRadius: 10,
    alignItems: 'center'
  },
  resetText: { 
    color: 'white', 
    fontWeight: '700', 
    textAlign: 'center' 
  },
  buttonDisabled: {
    opacity: 0.5
  },
  uploadProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#e0f2fe',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    gap: 8
  },
  uploadText: {
    color: '#0369a1',
    fontSize: 14,
    fontWeight: '500'
  }
});