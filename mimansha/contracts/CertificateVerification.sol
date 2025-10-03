// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract CertificateVerification {
    struct Certificate {
        uint256 id;
        string candidateName;
        string courseName;
        string issuerName;
        uint256 issueDate;
        address issuer;
        bool isValid;
    }
    
    mapping(bytes32 => Certificate) public certificates;
    mapping(address => bool) public authorizedIssuers;
    address public admin;
    uint256 public certificateCount;
    
    event CertificateIssued(
        bytes32 indexed certificateHash,
        string candidateName,
        string courseName,
        address indexed issuer,
        uint256 timestamp
    );
    
    event CertificateRevoked(
        bytes32 indexed certificateHash,
        uint256 timestamp
    );
    
    event IssuerAuthorized(
        address indexed issuer,
        uint256 timestamp
    );
    
    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }
    
    modifier onlyAuthorizedIssuer() {
        require(authorizedIssuers[msg.sender], "Not an authorized issuer");
        _;
    }
    
    constructor() {
        admin = msg.sender;
        authorizedIssuers[msg.sender] = true;
    }
    
    // Function 1: Issue a new certificate
    function issueCertificate(
        string memory _candidateName,
        string memory _courseName,
        string memory _issuerName
    ) public onlyAuthorizedIssuer returns (bytes32) {
        require(bytes(_candidateName).length > 0, "Candidate name required");
        require(bytes(_courseName).length > 0, "Course name required");
        
        // Generate unique certificate hash
        bytes32 certificateHash = keccak256(abi.encodePacked(
            _candidateName,
            _courseName,
            msg.sender,
            block.timestamp,
            certificateCount
        ));
        
        require(!certificates[certificateHash].isValid, "Certificate already exists");
        
        certificates[certificateHash] = Certificate({
            id: certificateCount,
            candidateName: _candidateName,
            courseName: _courseName,
            issuerName: _issuerName,
            issueDate: block.timestamp,
            issuer: msg.sender,
            isValid: true
        });
        
        certificateCount++;
        
        emit CertificateIssued(
            certificateHash,
            _candidateName,
            _courseName,
            msg.sender,
            block.timestamp
        );
        
        return certificateHash;
    }
    
    // Function 2: Verify a certificate
    function verifyCertificate(bytes32 _certificateHash) public view returns (
        bool isValid,
        string memory candidateName,
        string memory courseName,
        string memory issuerName,
        uint256 issueDate,
        address issuer
    ) {
        Certificate memory cert = certificates[_certificateHash];
        
        return (
            cert.isValid,
            cert.candidateName,
            cert.courseName,
            cert.issuerName,
            cert.issueDate,
            cert.issuer
        );
    }
    
    // Bonus Function: Revoke a certificate
    function revokeCertificate(bytes32 _certificateHash) public {
        Certificate storage cert = certificates[_certificateHash];
        
        require(
            msg.sender == cert.issuer || msg.sender == admin,
            "Only issuer or admin can revoke"
        );
        require(cert.isValid, "Certificate already revoked or doesn't exist");
        
        cert.isValid = false;
        
        emit CertificateRevoked(_certificateHash, block.timestamp);
    }
    
    // Authorize new issuer (only admin)
    function authorizeIssuer(address _issuer) public onlyAdmin {
        require(_issuer != address(0), "Invalid address");
        require(!authorizedIssuers[_issuer], "Already authorized");
        
        authorizedIssuers[_issuer] = true;
        
        emit IssuerAuthorized(_issuer, block.timestamp);
    }
    
    // Remove issuer authorization (only admin)
    function revokeIssuerAuthorization(address _issuer) public onlyAdmin {
        require(authorizedIssuers[_issuer], "Not an authorized issuer");
        require(_issuer != admin, "Cannot revoke admin");
        
        authorizedIssuers[_issuer] = false;
    }
    
    // Check if address is authorized issuer
    function isAuthorizedIssuer(address _address) public view returns (bool) {
        return authorizedIssuers[_address];
    }
    
    // Get certificate details by hash
    function getCertificate(bytes32 _certificateHash) public view returns (Certificate memory) {
        return certificates[_certificateHash];
    }
}