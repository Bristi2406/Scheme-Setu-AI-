"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findDemoUserById = exports.demoUsers = void 0;
exports.demoUsers = [];
const findDemoUserById = (id) => exports.demoUsers.find((user) => user.id === id);
exports.findDemoUserById = findDemoUserById;
