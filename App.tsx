import { useState } from 'react';
import {
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {
  calculateOhmsLaw,
  type InputValues,
  type Result,
} from './calculator';

const formatValue = (value: number) => Number(value.toPrecision(6)).toString();
const parseValue = (value: string) =>
  value.trim() === '' ? undefined : Number(value.trim());

export default function App() {
  const [voltage, setVoltage] = useState('');
  const [current, setCurrent] = useState('');
  const [resistance, setResistance] = useState('');
  const [power, setPower] = useState('');
  const [results, setResults] = useState<Result[]>([]);
  const [error, setError] = useState('');

  const clearFeedback = () => {
    setResults([]);
    setError('');
  };

  const calculate = () => {
    clearFeedback();

    const values: InputValues = {
      voltage: parseValue(voltage),
      current: parseValue(current),
      resistance: parseValue(resistance),
      power: parseValue(power),
    };
    const outcome = calculateOhmsLaw(values);
    if (!outcome.ok) {
      setError(outcome.error);
      return;
    }
    setResults(outcome.results);
  };

  const reset = () => {
    setVoltage('');
    setCurrent('');
    setResistance('');
    setPower('');
    clearFeedback();
  };

  const fields = [
    { label: 'Voltage', unit: 'V', value: voltage, change: setVoltage },
    { label: 'Current', unit: 'A', value: current, change: setCurrent },
    { label: 'Resistance', unit: 'Ω', value: resistance, change: setResistance },
    { label: 'Power', unit: 'W', value: power, change: setPower },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.screen}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>SARTELL <Text style={styles.brandAccent}>VLAB</Text></Text>
            <Text style={styles.headerCaption}>ENGINEERING ANALYSIS</Text>
          </View>
          <View style={styles.stageBadge}>
            <Text style={styles.stageText}>STAGING</Text>
          </View>
        </View>

        <View style={styles.intro}>
          <Text style={styles.eyebrow}>DC CIRCUITS</Text>
          <Text style={styles.title}>Ohm&apos;s law{"\n"}&amp; power</Text>
          <Text style={styles.subtitle}>
            Enter any two values to solve for the other two.
          </Text>
        </View>

        <View style={styles.card}>
          {fields.map((field, index) => (
            <View
              key={field.label}
              style={[styles.fieldRow, index === fields.length - 1 && styles.lastFieldRow]}
            >
              <View style={styles.fieldLabel}>
                <Text style={styles.fieldName}>{field.label}</Text>
                <Text style={styles.fieldUnit}>{field.unit}</Text>
              </View>
              <TextInput
                accessibilityLabel={`${field.label} in ${field.unit}`}
                keyboardType="decimal-pad"
                maxLength={12}
                onChangeText={(text) => {
                  field.change(text);
                  clearFeedback();
                }}
                onSubmitEditing={calculate}
                placeholder="Leave blank to solve"
                placeholderTextColor="#9AA6B5"
                style={styles.input}
                value={field.value}
              />
            </View>
          ))}

          <View style={styles.actions}>
            <Pressable
              accessibilityRole="button"
              onPress={reset}
              style={({ pressed }) => [styles.secondaryButton, pressed && styles.secondaryButtonPressed]}
            >
              <Text style={styles.secondaryButtonText}>Clear</Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={calculate}
              style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
            >
              <Text style={styles.buttonText}>Calculate</Text>
              <Text style={styles.buttonArrow}>→</Text>
            </Pressable>
          </View>

          {error ? (
            <Text accessibilityLiveRegion="polite" style={styles.error}>
              {error}
            </Text>
          ) : null}

          {results.length > 0 ? (
            <View accessibilityLiveRegion="polite" style={styles.result}>
              {results.map((result, index) => (
                <View
                  key={result.label}
                  style={[styles.resultRow, index === 0 && styles.firstResultRow]}
                >
                  <Text style={styles.resultLabel}>{result.label.toUpperCase()}</Text>
                  <Text style={styles.resultValue}>
                    {formatValue(result.value)}{' '}
                    <Text style={styles.resultUnit}>{result.unit}</Text>
                  </Text>
                </View>
              ))}
            </View>
          ) : null}
        </View>

        <View style={styles.formulaCard}>
          <Text style={styles.formulaLabel}>THE RELATIONSHIP</Text>
          <Text style={styles.formula}>V = I × R</Text>
          <Text style={styles.formulaSecondary}>P = V × I</Text>
          <Text style={styles.formulaCaption}>
            Voltage = Current × Resistance · Power = Voltage × Current
          </Text>
        </View>

        <Text style={styles.disclaimer}>
          Prototype for educational and staging use. Verify calculations before engineering use.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: '#F3F6FA',
    flex: 1,
  },
  screen: {
    alignSelf: 'center',
    maxWidth: 560,
    paddingBottom: 36,
    paddingHorizontal: 24,
    paddingTop: 16,
    width: '100%',
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  brand: {
    color: '#15263D',
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  brandAccent: {
    color: '#148A83',
  },
  headerCaption: {
    color: '#7A8797',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 1.5,
    marginTop: 4,
  },
  stageBadge: {
    backgroundColor: '#E1F2EF',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  stageText: {
    color: '#14766F',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.8,
  },
  intro: {
    marginBottom: 24,
    marginTop: 48,
  },
  eyebrow: {
    color: '#148A83',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 1.8,
    marginBottom: 10,
  },
  title: {
    color: '#15263D',
    fontSize: 38,
    fontWeight: '800',
    letterSpacing: -1.2,
    lineHeight: 43,
  },
  subtitle: {
    color: '#637185',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 12,
    maxWidth: 340,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E5EAF0',
    borderRadius: 20,
    borderWidth: 1,
    padding: 20,
  },
  fieldRow: {
    borderBottomColor: '#EDF0F4',
    borderBottomWidth: 1,
    paddingBottom: 16,
    marginBottom: 16,
  },
  lastFieldRow: {
    borderBottomWidth: 0,
    marginBottom: 8,
  },
  fieldLabel: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 9,
  },
  fieldName: {
    color: '#27384F',
    fontSize: 14,
    fontWeight: '700',
  },
  fieldUnit: {
    color: '#738196',
    fontSize: 12,
    fontWeight: '700',
  },
  input: {
    backgroundColor: '#F6F8FB',
    borderColor: '#E8EDF2',
    borderRadius: 10,
    borderWidth: 1,
    color: '#15263D',
    fontSize: 15,
    paddingHorizontal: 13,
    paddingVertical: 12,
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 8,
  },
  secondaryButton: {
    alignItems: 'center',
    borderColor: '#D4DEE8',
    borderRadius: 12,
    borderWidth: 1,
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  secondaryButtonPressed: {
    backgroundColor: '#EDF2F6',
  },
  secondaryButtonText: {
    color: '#526276',
    fontSize: 14,
    fontWeight: '800',
  },
  button: {
    alignItems: 'center',
    backgroundColor: '#147F79',
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    flex: 1,
    paddingHorizontal: 18,
    paddingVertical: 15,
  },
  buttonPressed: {
    backgroundColor: '#106C67',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
  buttonArrow: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '600',
    marginLeft: 9,
    marginTop: -2,
  },
  error: {
    color: '#B33E42',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 14,
  },
  result: {
    backgroundColor: '#EAF6F3',
    borderColor: '#CDE9E3',
    borderRadius: 12,
    borderWidth: 1,
    marginTop: 16,
    paddingHorizontal: 16,
    paddingVertical: 5,
  },
  resultRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  firstResultRow: {
    borderBottomColor: '#CDE9E3',
    borderBottomWidth: 1,
  },
  resultLabel: {
    color: '#14766F',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.3,
  },
  resultValue: {
    color: '#15263D',
    fontSize: 22,
    fontWeight: '800',
  },
  resultUnit: {
    color: '#526276',
    fontSize: 16,
    fontWeight: '600',
  },
  formulaCard: {
    backgroundColor: '#15263D',
    borderRadius: 16,
    marginTop: 18,
    padding: 20,
  },
  formulaLabel: {
    color: '#8FA4BA',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.4,
  },
  formula: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginTop: 10,
  },
  formulaSecondary: {
    color: '#FFFFFF',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.5,
    marginTop: 7,
  },
  formulaCaption: {
    color: '#BBC8D6',
    fontSize: 12,
    marginTop: 5,
  },
  disclaimer: {
    color: '#7A8797',
    fontSize: 11,
    lineHeight: 17,
    marginHorizontal: 4,
    marginTop: 18,
    textAlign: 'center',
  },
});
