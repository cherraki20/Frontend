import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ArrowLeft,
  User,
  Building,
  Mail,
  Lock,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

const Register = () => {
  const [step, setStep] = useState(1);
  const [userType, setUserType] = useState('student');

  const [basicData, setBasicData] = useState({
    email: '',
    password: '',
    confirmPassword: ''
  });

  const [studentData, setStudentData] = useState({
    firstName: '',
    lastName: '',
    university: '',
    fieldOfStudy: ''
  });

  const [companyData, setCompanyData] = useState({
    companyName: '',
    sector: '',
    size: ''
  });

  const [acceptTerms, setAcceptTerms] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleNext = () => {
    // Step 1 validation
    if (
      step === 1 &&
      (!basicData.email ||
        !basicData.password ||
        basicData.password !== basicData.confirmPassword)
    ) {
      setError('Veuillez remplir tous les champs correctement');
      return;
    }

    // Step 2 validation
    if (step === 2) {
      if (userType === 'student') {
        const { firstName, lastName, university, fieldOfStudy } = studentData;
        if (!firstName || !lastName || !university || !fieldOfStudy) {
          setError('Veuillez compléter les informations de l’étudiant');
          return;
        }
      } else {
        const { companyName, sector } = companyData;
        if (!companyName || !sector) {
          setError("Veuillez compléter les informations de l'entreprise");
          return;
        }
      }
    }

    setError('');
    setStep((s) => Math.min(3, s + 1));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!acceptTerms) {
      setError("Vous devez accepter les conditions d'utilisation");
      return;
    }

    setError('');
    setIsLoading(true);

    const userData = {
      email: basicData.email,
       password: basicData.password,
      type: userType,
      name:
        userType === 'student'
          ? `${studentData.firstName} ${studentData.lastName}`.trim()
          : companyData.companyName,
      profile: userType === 'student' ? studentData : companyData
    };
    console.log(userData)

    try {
      const success = await register(userData);
      if (success) {
        navigate('/dashboard');
      } else {
        setError("Une erreur s'est produite lors de l'inscription");
      }
    } catch (err) {
      setError('Une erreur s’est produite. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold text-foreground mb-4">
        Choisissez votre profil
      </h2>

      {/* User Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <button
          type="button"
          onClick={() => setUserType('student')}
          className={`p-6 rounded-xl border-2 transition-all ${
            userType === 'student'
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-muted-foreground'
          }`}
        >
          <User
            className={`w-8 h-8 mx-auto mb-3 ${
              userType === 'student' ? 'text-primary' : 'text-muted-foreground'
            }`}
          />
          <h3 className="font-semibold text-foreground mb-2">Étudiant</h3>
          <p className="text-sm text-muted-foreground">
            Recherche de stages et d'emplois
          </p>
        </button>

        <button
          type="button"
          onClick={() => setUserType('company')}
          className={`p-6 rounded-xl border-2 transition-all ${
            userType === 'company'
              ? 'border-primary bg-primary/5'
              : 'border-border hover:border-muted-foreground'
          }`}
        >
          <Building
            className={`w-8 h-8 mx-auto mb-3 ${
              userType === 'company' ? 'text-primary' : 'text-muted-foreground'
            }`}
          />
          <h3 className="font-semibold text-foreground mb-2">Entreprise</h3>
          <p className="text-sm text-muted-foreground">
            Publier des offres et recruter
          </p>
        </button>
      </div>

      {/* Basic Info */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Adresse email
          </label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="email"
              value={basicData.email}
              onChange={(e) =>
                setBasicData({ ...basicData, email: e.target.value })
              }
              className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
              placeholder="votre@email.com"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Mot de passe
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="password"
              value={basicData.password}
              onChange={(e) =>
                setBasicData({ ...basicData, password: e.target.value })
              }
              className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
              placeholder="••••••••"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Confirmer le mot de passe
          </label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
            <input
              type="password"
              value={basicData.confirmPassword}
              onChange={(e) =>
                setBasicData({
                  ...basicData,
                  confirmPassword: e.target.value
                })
              }
              className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
              placeholder="••••••••"
              required
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div className="flex items-center mb-4">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="mr-4 p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </button>
        <h2 className="text-xl font-semibold text-foreground">
          {userType === 'student'
            ? 'Informations étudiant'
            : "Informations entreprise"}
        </h2>
      </div>

      {userType === 'student' ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Prénom
              </label>
              <input
                type="text"
                value={studentData.firstName}
                onChange={(e) =>
                  setStudentData({
                    ...studentData,
                    firstName: e.target.value
                  })
                }
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Nom
              </label>
              <input
                type="text"
                value={studentData.lastName}
                onChange={(e) =>
                  setStudentData({
                    ...studentData,
                    lastName: e.target.value
                  })
                }
                className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Université
            </label>
            <div className="relative">
              <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                value={studentData.university}
                onChange={(e) =>
                  setStudentData({
                    ...studentData,
                    university: e.target.value
                  })
                }
                className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
                placeholder="Ex: ENSIAS, EST..."
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Domaine d'étude
            </label>
            <input
              type="text"
              value={studentData.fieldOfStudy}
              onChange={(e) =>
                setStudentData({
                  ...studentData,
                  fieldOfStudy: e.target.value
                })
              }
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground placeholder:text-muted-foreground"
              placeholder="Ex: Informatique, Marketing..."
              required
            />
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Nom de l'entreprise
            </label>
            <div className="relative">
              <Building className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                value={companyData.companyName}
                onChange={(e) =>
                  setCompanyData({
                    ...companyData,
                    companyName: e.target.value
                  })
                }
                className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Secteur d'activité
            </label>
            <div className="relative">
              <Briefcase className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <select
                value={companyData.sector}
                onChange={(e) =>
                  setCompanyData({ ...companyData, sector: e.target.value })
                }
                className="w-full pl-12 pr-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground"
                required
              >
                <option value="">Sélectionner un secteur</option>
                <option value="Technologie">Technologie</option>
                <option value="Finance">Finance</option>
                <option value="Marketing">Marketing</option>
                <option value="Ressources Humaines">Ressources Humaines</option>
                <option value="Commerce">Commerce</option>
                <option value="Industrie">Industrie</option>
                <option value="Autre">Autre</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">
              Taille de l'entreprise
            </label>
            <select
              value={companyData.size}
              onChange={(e) =>
                setCompanyData({ ...companyData, size: e.target.value })
              }
              className="w-full px-4 py-3 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring/20 focus:border-primary text-foreground"
            >
              <option value="">Sélectionner une taille</option>
              <option value="1-10">1-10 employés</option>
              <option value="11-50">11-50 employés</option>
              <option value="51-200">51-200 employés</option>
              <option value="201-500">201-500 employés</option>
              <option value="500+">500+ employés</option>
            </select>
          </div>
        </div>
      )}
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div className="flex items-center mb-4">
        <button
          type="button"
          onClick={() => setStep(2)}
          className="mr-4 p-2 hover:bg-muted rounded-lg transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-muted-foreground" />
        </button>
        <h2 className="text-xl font-semibold text-foreground">Finalisation</h2>
      </div>

      <div className="bg-primary/10 border border-primary/20 rounded-lg p-6">
        <h3 className="font-semibold text-foreground mb-2">
          Récapitulatif de votre inscription
        </h3>
        <div className="text-sm text-muted-foreground space-y-1">
          <p>
            <strong>Type:</strong>{' '}
            {userType === 'student' ? 'Étudiant' : 'Entreprise'}
          </p>
          <p>
            <strong>Email:</strong> {basicData.email}
          </p>

          {userType === 'student' ? (
            <>
              <p>
                <strong>Nom:</strong>{' '}
                {studentData.firstName} {studentData.lastName}
              </p>
              <p>
                <strong>Université:</strong> {studentData.university}
              </p>
              <p>
                <strong>Domaine d'étude:</strong> {studentData.fieldOfStudy}
              </p>
            </>
          ) : (
            <>
              <p>
                <strong>Entreprise:</strong> {companyData.companyName}
              </p>
              <p>
                <strong>Secteur:</strong> {companyData.sector}
              </p>
              {companyData.size && (
                <p>
                  <strong>Taille:</strong> {companyData.size}
                </p>
              )}
            </>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <label className="flex items-start space-x-3">
          <input
            type="checkbox"
            checked={acceptTerms}
            onChange={(e) => setAcceptTerms(e.target.checked)}
            className="mt-1 rounded border-border text-primary focus:ring-ring/20"
          />
          <span className="text-sm text-muted-foreground">
            J'accepte les{' '}
            <Link to="/terms" className="text-primary hover:text-primary/80">
              conditions d'utilisation
            </Link>{' '}
            et la{' '}
            <Link to="/privacy" className="text-primary hover:text-primary/80">
              politique de confidentialité
            </Link>{' '}
            de ForsaFinder.
          </span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-primary/10 flex items-center justify-center py-12 px-4">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center">
              <span className="text-white font-bold text-xl">FF</span>
            </div>
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            Créer votre compte
          </h1>
          <p className="text-muted-foreground">
            Rejoignez la communauté ForsaFinder
          </p>
        </div>

        {/* Progress */}
        <div className="flex items-center justify-center mb-8">
          {[1, 2, 3].map((stepNumber) => (
            <div key={stepNumber} className="flex items-center">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  stepNumber <= step
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {stepNumber}
              </div>
              {stepNumber < 3 && (
                <div
                  className={`w-12 h-1 mx-2 ${
                    stepNumber < step ? 'bg-primary' : 'bg-muted'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div className="card-premium">
          <form
            onSubmit={
              step === 3 ? handleSubmit : (e) => { e.preventDefault(); handleNext(); }
            }
          >
            {error && (
              <div className="bg-destructive/10 border border-destructive/20 text-destructive px-4 py-3 rounded-lg text-sm mb-6">
                {error}
              </div>
            )}

            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}

            {/* Submit Button */}
            <div className="mt-6">
              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground py-3 rounded-lg font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  'Création...'
                ) : step === 3 ? (
                  'Créer mon compte'
                ) : (
                  <>
                    Continuer
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Login Link */}
          <div className="mt-6 text-center">
            <p className="text-muted-foreground">
              Déjà un compte ?{' '}
              <Link
                to="/login"
                className="text-primary hover:text-primary/80 font-medium transition-colors"
              >
                Se connecter
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
