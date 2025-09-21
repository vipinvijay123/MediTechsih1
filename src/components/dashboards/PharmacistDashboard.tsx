import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { CheckCircle, Package, Truck, Bell, BarChart3, Clock, X } from 'lucide-react';
import DashboardCard from '../DashboardCard';
import { medicineService } from '../../services/medicineService';
import { prescriptionService } from '../../services/prescriptionService';
import VoiceEnabledButton from '../VoiceEnabledButton';

const PharmacistDashboard: React.FC = () => {
  const { t } = useTranslation();
  const [medicines, setMedicines] = useState([]);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [prescriptions, setPrescriptions] = useState([]);
  const [selectedPrescription, setSelectedPrescription] = useState(null);
  const [loadingPrescriptions, setLoadingPrescriptions] = useState(false);
  const [verifying, setVerifying] = useState(false);

  useEffect(() => {
    loadMedicines();
  }, []);

  const loadMedicines = async () => {
    try {
      const meds = await medicineService.getMedicines();
      setMedicines(meds);
    } catch (error) {
      console.error('Error loading medicines:', error);
    }
  };

  const loadPrescriptions = async () => {
    try {
      setLoadingPrescriptions(true);
      const data = await prescriptionService.getDoctorPrescriptions(''); // Fetch all or implement pharmacist-specific fetch
      setPrescriptions(data);
    } catch (error) {
      console.error('Error loading prescriptions:', error);
    } finally {
      setLoadingPrescriptions(false);
    }
  };

  const handleVerifyPrescription = () => {
    loadPrescriptions();
    setShowVerifyModal(true);
  };

  const handleCloseModal = () => {
    setShowVerifyModal(false);
    setSelectedPrescription(null);
  };

  const handleSelectPrescription = (prescription) => {
    setSelectedPrescription(prescription);
  };

  const handleConfirmVerification = async () => {
    if (!selectedPrescription) return;
    setVerifying(true);
    try {
      await prescriptionService.verifyPrescription(selectedPrescription.id, 'pharmacist_123'); // Replace with actual pharmacist ID
      alert('Prescription verified and dispensed successfully.');
      handleCloseModal();
    } catch (error) {
      console.error('Error verifying prescription:', error);
      alert('Failed to verify prescription.');
    } finally {
      setVerifying(false);
    }
  };

  const handleInventory = () => {
    alert('Inventory management coming soon.');
  };

  const handleDispensing = () => {
    alert('Medicine dispensing workflow coming soon.');
  };

  const handleNotifications = () => {
    alert('Patient pickup notifications coming soon.');
  };

  const handleReports = () => {
    alert('Sales and prescription analytics coming soon.');
  };

  const handlePendingOrders = () => {
    alert('Pending orders tracking coming soon.');
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          {t('pharmacist.dashboard')}
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Manage prescriptions and medicine inventory
        </p>
      </div>

      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          {t('pharmacist.medicineInventory')}
        </h2>
        {medicines.length === 0 ? (
          <p className="text-gray-500 dark:text-gray-400">No medicines available</p>
        ) : (
          <ul className="space-y-2 max-h-64 overflow-y-auto border border-gray-200 dark:border-gray-700 rounded p-4 bg-white dark:bg-gray-800">
            {medicines.map((medicine) => (
              <li key={medicine.id} className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{medicine.name}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{medicine.description}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Qty: {medicine.quantity}</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Price: ${medicine.price.toFixed(2)}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <DashboardCard
          title={t('pharmacist.verifyPrescription')}
          description="Verify digital prescriptions"
          icon={CheckCircle}
          onClick={handleVerifyPrescription}
          color="blue"
        />

        <DashboardCard
          title={t('pharmacist.inventory')}
          description="Medicine stock management"
          icon={Package}
          onClick={handleInventory}
          color="green"
        />

        <DashboardCard
          title={t('pharmacist.dispensing')}
          description="Medicine dispensing workflow"
          icon={Truck}
          onClick={handleDispensing}
          color="purple"
        />

        <DashboardCard
          title={t('pharmacist.notifications')}
          description="Patient pickup notifications"
          icon={Bell}
          onClick={handleNotifications}
          color="orange"
        />

        <DashboardCard
          title="Analytics"
          description="Sales and prescription analytics"
          icon={BarChart3}
          onClick={handleReports}
          color="teal"
        />

        <DashboardCard
          title="Pending Orders"
          description="Track pending medicine orders"
          icon={Clock}
          onClick={handlePendingOrders}
          color="red"
        />
      </div>

      {showVerifyModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-500 to-purple-500">
              <h2 className="text-2xl font-bold text-white">Verify Prescriptions</h2>
              <VoiceEnabledButton
                onClick={handleCloseModal}
                variant="secondary"
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-white border-0"
                voiceLabel="Close verify modal"
                icon={X}
              >
                <span className="sr-only">Close</span>
              </VoiceEnabledButton>
            </div>
            <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
              {loadingPrescriptions ? (
                <p>Loading prescriptions...</p>
              ) : prescriptions.length === 0 ? (
                <p>No prescriptions found.</p>
              ) : (
                <ul className="space-y-3">
                  {prescriptions.map((prescription) => (
                    <li
                      key={prescription.id}
                      onClick={() => handleSelectPrescription(prescription)}
                      className={`p-4 rounded-xl border cursor-pointer ${
                        selectedPrescription?.id === prescription.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                      }`}
                    >
                      <p className="font-semibold">{prescription.id}</p>
                      <p>Status: {prescription.status}</p>
                      <p>Patient: {prescription.patient?.name || 'Unknown'}</p>
                      <p>Doctor: {prescription.doctor?.name || 'Unknown'}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div className="flex justify-end p-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={handleConfirmVerification}
                disabled={!selectedPrescription || verifying}
                className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
              >
                {verifying ? 'Verifying...' : 'Verify & Dispense'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PharmacistDashboard;
