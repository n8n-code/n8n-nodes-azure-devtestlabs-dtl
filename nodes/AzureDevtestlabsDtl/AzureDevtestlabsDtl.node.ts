import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureDevtestlabsDtl implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Devtestlabs Dtl',
                name: 'N8nDevAzureDevtestlabsDtl',
                icon: { light: 'file:./azure-devtestlabs-dtl.png', dark: 'file:./azure-devtestlabs-dtl.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'DevTest Labs Client.',
                defaults: { name: 'Azure Devtestlabs Dtl' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureDevtestlabsDtlApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
