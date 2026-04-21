import { StyleSheet } from 'react-native';

export const globalStyles ={
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC', // soft professional background
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 25,
    color: '#0F172A', // premium dark tone
    letterSpacing: 0.5,
  },
  button: {
    backgroundColor: '#2563EB', // modern blue
    padding: 16,
    borderRadius: 12,
    width: '85%',
    alignItems: 'center',
    marginVertical: 12,
    elevation: 4, // Android shadow
    shadowColor: '#000', // iOS shadow
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 17,
    letterSpacing: 0.6,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 14,
    borderRadius: 10,
    marginBottom: 18,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
    color: '#1E293B',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 3,
  },
};