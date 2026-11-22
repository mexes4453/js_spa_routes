// Setup event listener before emitting the event. This is the right order.
// one can setup multiple event listeners for the same event.
// during event emit, additional argumenets can be passed.
const EventEmitter = require('events')

const customEmitter = new EventEmitter()

customEmitter.on('response', () => { 
    console.log(`evt (response): Data received`);
});

customEmitter.on('feedback', (name, id) => {
    console.log(`evt (feedback): Received user( ${name} ) with id( ${id} )`);
})


customEmitter.emit('response');
customEmitter.emit('feedback', 'john', 43);

