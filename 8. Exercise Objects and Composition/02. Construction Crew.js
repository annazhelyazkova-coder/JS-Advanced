function constrctionCrew(obj) {
   if (!obj.dizziness){
    return obj;
   }

   obj.levelOfHydrated += obj.weight * obj.experience * 0.1;
   obj.dizziness = false;
   return obj;
}
console.log(constrctionCrew({ weight: 80,
    experience: 1,
    levelOfHydrated: 0,
    dizziness: true }
));
console.log(constrctionCrew({ weight: 120,
    experience: 20,
    levelOfHydrated: 200,
    dizziness: true }  
));
console.log(constrctionCrew({ weight: 95,
    experience: 3,
    levelOfHydrated: 0,
    dizziness: false }  
));
