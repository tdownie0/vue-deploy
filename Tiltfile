docker_build(
    'rumsauce/test:client-vue-dev',
    './',
    target='dev',
    live_update=[
        sync('.', '/usr/src/app'),
        run('npm install', trigger=['package.json', 'package-lock.json']),
    ],
)
k8s_yaml(kustomize('../../deployments/overlays/dev/vue'))
k8s_resource('vue-frontend')