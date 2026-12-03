import { useState, useEffect, useContext } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import Step1 from '@/features/auth/components/Step1';
import AccountStep from '@/features/auth/components/AccountStep';
import Step3 from '@/features/auth/components/Step3';
import { AuthContext } from '~/providers/SessionProvider';
import { getYears } from '~/db/queries';
import useGet from '~/db/useGet';

const SignUpPage = () => {
  const [step, setStep] = useState(0);
  const { session } = useContext(AuthContext);
  const { data: years } = useGet(getYears);

  useEffect(() => {
    if (session) {
      setStep(1);
    }
  }, []);

  return (
    <SafeAreaView style={{ backgroundColor: 'white', flex: 1 }}>
      {step === 0 ? (
        <Step1 session={session} setStep={setStep} />
      ) : step === 1 ? (
        <AccountStep session={session} setStep={setStep} />
      ) : (
        <Step3 years={years} />
      )}
    </SafeAreaView>
  );
};

export default SignUpPage;
