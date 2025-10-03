'use client'
import React, { useState } from "react";
import {WalletButton} from "@vechain/dapp-kit-react"

const CertificateVerificationApp: React.FC = () => {
  const [candidateName, setCandidateName] = useState("");
  const [courseName, setCourseName] = useState("");
  const [issuerName, setIssuerName] = useState("");
  const [certificateHash, setCertificateHash] = useState("");
  const [issuerAddress, setIssuerAddress] = useState("");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white shadow-xl rounded-2xl p-6 space-y-6">
        <h1 className="text-2xl font-bold text-center">
          Certificate Verification DApp
        </h1>
        <WalletButton />

        {/* Issue Certificate */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Issue Certificate</h2>
          <input
            type="text"
            placeholder="Candidate Name"
            value={candidateName}
            onChange={(e) => setCandidateName(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="text"
            placeholder="Course Name"
            value={courseName}
            onChange={(e) => setCourseName(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <input
            type="text"
            placeholder="Issuer Name"
            value={issuerName}
            onChange={(e) => setIssuerName(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600">
            Issue Certificate
          </button>
        </div>

        {/* Verify Certificate */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Verify Certificate</h2>
          <input
            type="text"
            placeholder="Certificate Hash"
            value={certificateHash}
            onChange={(e) => setCertificateHash(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600">
            Verify Certificate
          </button>
        </div>

        {/* Revoke Certificate */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Revoke Certificate</h2>
          <input
            type="text"
            placeholder="Certificate Hash"
            value={certificateHash}
            onChange={(e) => setCertificateHash(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
            Revoke Certificate
          </button>
        </div>

        {/* Authorize Issuer */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Authorize Issuer (Admin Only)</h2>
          <input
            type="text"
            placeholder="Issuer Address"
            value={issuerAddress}
            onChange={(e) => setIssuerAddress(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-purple-500 text-white py-2 rounded-lg hover:bg-purple-600">
            Authorize Issuer
          </button>
        </div>

        {/* Revoke Issuer */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Revoke Issuer (Admin Only)</h2>
          <input
            type="text"
            placeholder="Issuer Address"
            value={issuerAddress}
            onChange={(e) => setIssuerAddress(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600">
            Revoke Issuer
          </button>
        </div>

        {/* Get Certificate Details */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Get Certificate Details</h2>
          <input
            type="text"
            placeholder="Certificate Hash"
            value={certificateHash}
            onChange={(e) => setCertificateHash(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600">
            Get Certificate
          </button>
        </div>

        {/* Check Authorized Issuer */}
        <div className="space-y-2 border p-4 rounded-lg">
          <h2 className="text-lg font-semibold">Check Authorized Issuer</h2>
          <input
            type="text"
            placeholder="Issuer Address"
            value={issuerAddress}
            onChange={(e) => setIssuerAddress(e.target.value)}
            className="w-full border px-3 py-2 rounded-lg"
          />
          <button className="w-full bg-gray-500 text-white py-2 rounded-lg hover:bg-gray-600">
            Check Authorization
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateVerificationApp;
