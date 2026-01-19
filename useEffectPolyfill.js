function customUseEffect(callback, deps){
    const firstRender = useRef(true);
    const prevDeps = useRef([]);

    //first render
    if(firstRender.current){
        firstRender.current = false;
        const cleanup = callback();
        return () => {
            if(cleanup || typeof cleanup === "function"){
                cleanup();
            }
        }
    }

    const depsChanged = deps ? JSON.stringify(deps) !== JSON.stringify(prevDeps.current) : true;

    if(depsChanged){
        const cleanup = callback();
        if(cleanup && typeof cleanup === "function" && deps)
            cleanup();
    }

    prevDeps.current = deps || [];
    return;
}