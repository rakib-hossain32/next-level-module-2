
interface Developer<T,B= null> {
    name: string,
    salary: number,
    device: {
        brand: string,
        model: string,
        releasedyear: string
    },
    smartWatch: T,
    bike?: B
}

interface PoorDeveloper {
    heartRate: string,
    stopwatch: boolean
}

interface RichDeveloper {
    heartRate: string,
    callSupported: boolean,
    AiFeature: boolean,

}


const poorDeveloper: Developer<PoorDeveloper, {
    brand: string,
    model: string
}> ={
    name: "Mr. Poor",
    salary: 20,
    device: {
        brand: 'lenovo',
        model:'A21',
        releasedyear: '2022'
    },
    smartWatch: {
        heartRate: "222",
        stopwatch: true
    },
    bike: {
         brand: "Yamaha",
         model: "2323"
    }
}
const richDeveloper: Developer<RichDeveloper> ={
    name: "Mr. Rich",
    salary: 200,
    device: {
        brand: 'Apple',
        model:'16 pro',
        releasedyear: '2022'
    },
    smartWatch: {
        heartRate: "222",
        AiFeature:true,
        callSupported: true
    },
    bike: null
}