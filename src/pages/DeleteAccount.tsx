import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, AlertTriangle, Mail, KeyRound, Loader2, CheckCircle, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";
import { LanguageToggleButton } from "@/components/LanguageToggleButton";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import OtpInput from "react-otp-input";

type Step = 'email' | 'otp' | 'confirm';

const DeleteAccount = () => {
  const navigate = useNavigate();
  const { t } = useLanguage();
  
  const [step, setStep] = useState<Step>('email');
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isDeleted, setIsDeleted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const handleSendOtp = async () => {
    if (!email.trim()) {
      toast.error(t('delete_account.errors.emailRequired'));
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('send-deletion-otp', {
        body: { email: email.trim().toLowerCase() }
      });

      if (error) throw error;
      
      if (data?.error) {
        if (data.error === 'EMAIL_NOT_FOUND') {
          toast.error(t('delete_account.errors.emailNotFound'));
        } else {
          toast.error(t('delete_account.errors.generic'));
        }
        return;
      }

      toast.success(t('delete_account.step2.codeSent'));
      setStep('otp');
    } catch (error) {
      console.error('Error sending deletion OTP:', error);
      toast.error(t('delete_account.errors.generic'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (otp.length !== 6) {
      toast.error(t('delete_account.errors.invalidCode'));
      return;
    }

    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('verify-deletion-otp', {
        body: { email: email.trim().toLowerCase(), code: otp }
      });

      if (error) throw error;

      if (data?.error) {
        if (data.error === 'INVALID_CODE') {
          toast.error(t('delete_account.errors.invalidCode'));
        } else if (data.error === 'TOO_MANY_ATTEMPTS') {
          toast.error(t('delete_account.errors.tooManyAttempts'));
          setStep('email');
          setOtp('');
        } else if (data.error === 'EXPIRED') {
          toast.error(t('delete_account.errors.expired'));
          setStep('email');
          setOtp('');
        } else {
          toast.error(t('delete_account.errors.generic'));
        }
        return;
      }

      // OTP verified, go to confirmation step
      setStep('confirm');
    } catch (error) {
      console.error('Error verifying deletion OTP:', error);
      toast.error(t('delete_account.errors.generic'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleConfirmDeletion = async () => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase.functions.invoke('verify-deletion-otp', {
        body: { email: email.trim().toLowerCase(), code: otp, confirmDeletion: true }
      });

      if (error) throw error;

      if (data?.error) {
        toast.error(t('delete_account.errors.generic'));
        return;
      }

      setIsDeleted(true);
      toast.success(t('delete_account.success'));
    } catch (error) {
      console.error('Error deleting account:', error);
      toast.error(t('delete_account.errors.generic'));
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    setOtp('');
    await handleSendOtp();
  };

  const handleChangeEmail = () => {
    setStep('email');
    setOtp('');
  };

  if (isDeleted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="text-center max-w-md">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold text-black mb-4 font-baloo">
            {t('delete_account.successTitle')}
          </h1>
          <p className="text-gray-600 mb-6">
            {t('delete_account.successMessage')}
          </p>
          <Button onClick={() => navigate('/')} className="bg-primary hover:bg-primary/90">
            {t('delete_account.backToHome')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="p-4 flex justify-between items-center">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => step === 'email' ? navigate(-1) : handleChangeEmail()} 
          className="text-black hover:bg-transparent"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <LanguageToggleButton variant="light" />
      </div>

      <div className="p-6 max-w-md mx-auto">
        <h1 className="text-2xl font-bold text-black mb-2 font-baloo flex items-center gap-3">
          <Trash2 className="text-red-600" size={28} />
          {t('delete_account.title')}
        </h1>

        {/* Step 1: Email */}
        {step === 'email' && (
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm">1</div>
              <h2 className="text-lg font-semibold">{t('delete_account.step1.title')}</h2>
            </div>
            
            <p className="text-gray-600 mb-6">
              {t('delete_account.step1.description')}
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="inline h-4 w-4 mr-2" />
                  {t('delete_account.step1.emailLabel')}
                </label>
                <Input
                  type="email"
                  placeholder={t('delete_account.step1.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full"
                  disabled={isLoading}
                />
              </div>

              <Button
                onClick={handleSendOtp}
                disabled={isLoading || !email.trim()}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {t('delete_account.loading')}
                  </>
                ) : (
                  t('delete_account.step1.sendCode')
                )}
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: OTP */}
        {step === 'otp' && (
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm">2</div>
              <h2 className="text-lg font-semibold">{t('delete_account.step2.title')}</h2>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <p className="text-green-800 text-sm">
                {t('delete_account.step2.codeSentTo')} <strong>{email}</strong>
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <KeyRound className="inline h-4 w-4 mr-2" />
                  {t('delete_account.step2.codeLabel')}
                </label>
                <div className="flex justify-center">
                  <OtpInput
                    value={otp}
                    onChange={setOtp}
                    numInputs={6}
                    renderInput={(props) => (
                      <input
                        {...props}
                        className="!w-12 !h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-lg mx-1 focus:border-red-600 focus:outline-none"
                        disabled={isLoading}
                      />
                    )}
                  />
                </div>
              </div>

              <Button
                onClick={handleVerifyOtp}
                disabled={isLoading || otp.length !== 6}
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    {t('delete_account.loading')}
                  </>
                ) : (
                  t('delete_account.step2.verify')
                )}
              </Button>

              <div className="flex justify-between text-sm">
                <button
                  onClick={handleResendOtp}
                  disabled={isLoading}
                  className="text-red-600 hover:underline disabled:opacity-50"
                >
                  {t('delete_account.step2.requestNew')}
                </button>
                <button
                  onClick={handleChangeEmail}
                  disabled={isLoading}
                  className="text-gray-600 hover:underline disabled:opacity-50"
                >
                  {t('delete_account.step2.changeEmail')}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Confirm */}
        {step === 'confirm' && (
          <div className="mt-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center font-bold text-sm">3</div>
              <h2 className="text-lg font-semibold">{t('delete_account.step3.title')}</h2>
            </div>

            <div className="bg-red-50 border-2 border-red-300 rounded-lg p-4 mb-6">
              <div className="flex items-start gap-3">
                <AlertTriangle className="h-6 w-6 text-red-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-red-800 font-semibold mb-2">
                    {t('delete_account.step3.warning')}
                  </p>
                  <p className="text-red-700 text-sm mb-3">
                    {t('delete_account.step3.warningDetails')}
                  </p>
                  <ul className="text-red-700 text-sm list-disc pl-4 space-y-1">
                    <li>{t('delete_account.step3.dataList.posts')}</li>
                    <li>{t('delete_account.step3.dataList.profile')}</li>
                  </ul>
                </div>
              </div>
            </div>

            <Button
              onClick={handleConfirmDeletion}
              disabled={isLoading}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-base"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  {t('delete_account.loading')}
                </>
              ) : (
                t('delete_account.step3.confirmButton')
              )}
            </Button>

            <button
              onClick={() => navigate(-1)}
              disabled={isLoading}
              className="w-full mt-4 text-gray-600 hover:underline text-sm disabled:opacity-50"
            >
              {t('delete_account.step3.cancel')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeleteAccount;
