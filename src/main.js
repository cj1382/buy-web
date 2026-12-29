// 引入Vue的createApp，相当于#include <QApplication>
import { createApp } from 'vue'
// 引入根组件，相当于#include "mainwindow.h"
import App from './App.vue'

// 创建应用并挂载到 #app，相当于 QApplication a(argc, argv); w.show(); a.exec();
createApp(App).mount('#app')
