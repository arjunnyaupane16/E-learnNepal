import React, { useContext } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LanguageContext } from '../context/LanguageContext';
import { useTranslation } from 'react-i18next';

const languages = [
  { code: 'en', labelKey: 'english' },
  { code: 'ne', labelKey: 'nepali' },
  { code: 'hi', labelKey: 'hindi' },
];

const LanguageRegion = () => {
  const { language, changeLanguage } = useContext(LanguageContext);
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{t('select_language')}</Text>
      {languages.map(({ code, labelKey }) => (
        <TouchableOpacity
          key={code}
          style={[
            styles.option,
            language === code && styles.selectedOption,
          ]}
          onPress={() => changeLanguage(code)}
        >
          <Text
            style={[
              styles.optionText,
              language === code && styles.selectedText,
            ]}
          >
            {t(labelKey)}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
};

export default LanguageRegion;

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 18, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  option: {
    padding: 15,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
  },
  selectedOption: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  optionText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#333',
  },
  selectedText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
