import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureDevtestlabsDtlApi implements ICredentialType {
        name = 'N8nDevAzureDevtestlabsDtlApi';

        displayName = 'Azure Devtestlabs Dtl API';

        icon: Icon = { light: 'file:../nodes/AzureDevtestlabsDtl/azure-devtestlabs-dtl.png', dark: 'file:../nodes/AzureDevtestlabsDtl/azure-devtestlabs-dtl.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Devtestlabs Dtl API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
