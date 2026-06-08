import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    bom_json: {
                        table: 'sys_module'
                        id: '8e735a54d3db4b27a3f89535974c835f'
                    }
                    br0: {
                        table: 'sys_script'
                        id: '9ed551d52a324fb193f54ed45306e6ad'
                    }
                    cs0: {
                        table: 'sys_script_client'
                        id: 'fa58c88dc4944256b101815ce494dd51'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '62cbb81dedaa40e88b86a30333c9e209'
                    }
                    src_server_script_ts: {
                        table: 'sys_module'
                        id: '0577bbcc14574053a49f34be32184dc3'
                    }
                }
            }
        }
    }
}
