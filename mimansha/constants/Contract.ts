export const CONTRACT_ADDRESS='0xBd1034c29414f4Dd8E531C9F8eA3c52F8b3BB1e7'
export const CONTRACT_ABI= [
    {
      ""inputs"": [
        {
          ""internalType"": ""uint256"",
          ""name"": """",
          ""type"": ""uint256""
        }
      ],
      ""name"": ""certificates"",
      ""outputs"": [
        {
          ""internalType"": ""address"",
          ""name"": ""issuer"",
          ""type"": ""address""
        },
        {
          ""internalType"": ""address"",
          ""name"": ""recipient"",
          ""type"": ""address""
        },
        {
          ""internalType"": ""uint256"",
          ""name"": ""issueDate"",
          ""type"": ""uint256""
        },
        {
          ""internalType"": ""string"",
          ""name"": ""details"",
          ""type"": ""string""
        }
      ],
      ""stateMutability"": ""view"",
      ""type"": ""function""
    },
    {
      ""inputs"": [
        {
          ""internalType"": ""uint256"",
          ""name"": ""_certificateId"",
          ""type"": ""uint256""
        }
      ],
      ""name"": ""getCertificateDetails"",
      ""outputs"": [
        {
          ""internalType"": ""address"",
          ""name"": """",
          ""type"": ""address""
        },
        {
          ""internalType"": ""address"",
          ""name"": """",
          ""type"": ""address""
        },
        {
          ""internalType"": ""uint256"",
          ""name"": """",
          ""type"": ""uint256""
        },
        {
          ""internalType"": ""string"",
          ""name"": """",
          ""type"": ""string""
        }
      ],
      ""stateMutability"": ""view"",
      ""type"": ""function""
    },
    {
      ""inputs"": [
        {
          ""internalType"": ""address"",
          ""name"": ""_recipient"",
          ""type"": ""address""
        },
        {
          ""internalType"": ""string"",
          ""name"": ""_details"",
          ""type"": ""string""
        }
      ],
      ""name"": ""mintCertificate"",
      ""outputs"": [],
      ""stateMutability"": ""nonpayable"",
      ""type"": ""function""
    }
  ]