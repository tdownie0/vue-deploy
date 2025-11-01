docker_build(
    'rumsauce/test:client-vue',
    './',
)
k8s_yaml('../../deployments/vue/Deployment.yaml')
k8s_resource('vue-frontend', port_forwards=8080)