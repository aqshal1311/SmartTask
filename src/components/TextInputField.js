import React from 'react';
import { TextInput, View, StyleSheet } from 'react-native';
import { COLORS } from '../utils/colors';

/**
 * TextInputField Component
 * Text input reusable dengan styling konsisten
 */
const TextInputField = ({
  placeholder,
  value,
  onChangeText,
  multiline = false,
  numberOfLines = 1,
  editable = true,
  secureTextEntry = false,
  keyboardType = 'default',
  style,
}) => {
  return (
    <TextInput
      style={[
        styles.input,
        multiline && styles.multilineInput,
        !editable && styles.disabledInput,
        style,
      ]}
      placeholder={placeholder}
      placeholderTextColor={COLORS.mediumGray}
      value={value}
      onChangeText={onChangeText}
      multiline={multiline}
      numberOfLines={numberOfLines}
      editable={editable}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}
    />
  );
};

const styles = StyleSheet.create({
  input: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: COLORS.textPrimary,
    marginBottom: 12,
  },
  multilineInput: {
    textAlignVertical: 'top',
    minHeight: 100,
    paddingVertical: 12,
  },
  disabledInput: {
    backgroundColor: COLORS.lightGray,
    color: COLORS.textSecondary,
  },
});

export default TextInputField;
