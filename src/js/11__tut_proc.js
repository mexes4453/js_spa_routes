// Library for unique id and hash creation.
const { randomUUID, createHash } = require('crypto');

  sysExecv(command, args, options) {
    return new Promise((resolve, reject) => {
      const child = spawn(command, args, options);
      // Drain output without logging credentials, SQL data, or purchase tokens.
      child.stdout?.resume();
      child.stderr?.resume();
      child.once('error', reject);
      child.once('close', code => code === 0 ? resolve() : reject(new Error(`${command} failed (${code})`)));
    });
  },

==========
const db_backup = {
    async createTmpDb(dbName)
    {
        try{        
            console.log("[db]::createTmpDb ==> creating temp db (createdb)");
            await this.sysExecv("nice", 
                                [
                                      "-n", "10", /* set process to have lower priority */
                                      "createdb",
                                      "-h", appEnv.DB_HOST,
                                      "-p", appEnv.DB_PORT,
                                      "-U", appEnv.DB_USER,
                                      dbName
                                ],
                                { 
                                    env: {
                                             ...process.env,
                                             PGPASSWORD: appEnv.DB_PASSWORD,
                                         }
                                });
        }
        catch (error)
        {
            console.log("[db]::createTmpDb ==> Failed\n", error);
        }
    },
    



    async dropTmpDb(dbName)
    {
        try{        
            console.log("[db]::dropTmpDb ==> dropping temp db (createdb)");
            await this.sysExecv("nice", 
                                [
                                      "-n", "10", /* set process to have lower priority */
                                      "dropdb",
                                      "-h", appEnv.DB_HOST,
                                      "-p", appEnv.DB_PORT,
                                      "-U", appEnv.DB_USER,
                                      dbName
                                ],
                                { 
                                    env: {
                                             ...process.env,
                                             PGPASSWORD: appEnv.DB_PASSWORD,
                                            }
                                });
        }
        catch (error)
        {
            console.log("[db]::dropTmpDb ==> Failed\n", error);
        }
    },
    
    
    
    async restoreTmpDb(dbFilePath, dbName)
    {
        const tmpdbSeq = new Sequelize({
                               database: tmpDbName,
                               username: appEnv.DB_USER,
                               password: appEnv.DB_PASSWORD,
                               host: appEnv.DB_HOST, 
                               port: appEnv.DB_PORT, 
                               dialect: appEnv.DB_TYPE, // or 'mysql', 'sqlite', etc.
                            });
        try{        
            await this.createTmpDb(dbName);
            
            const dbBackupFile = path.resolve(dbFilePath);
            
            console.log("[db]::restoreTmpDb ==> restoring temp db (pg_restore)\n==>", dbBackupFile);
            await this.sysExecv("nice", 
                                [
                                      "-n", "10", /* set process to have lower priority */
                                      "pg_restore",
                                      "-h", appEnv.DB_HOST,
                                      "-p", appEnv.DB_PORT,
                                      "-U", appEnv.DB_USER,
                                      //"-v", // verbose mode - for debug use
                                      "-d", dbName,
                                      dbBackupFile,
                                ],
                                { 
                                    env: {
                                             ...process.env,
                                             PGPASSWORD: appEnv.DB_PASSWORD,
                                         }
                                });
        }
        catch (error)
        {
            console.log("[db]::restoreTmpDb ==> Failed\n", error);
        }
        return tmpdbSeq;
    },
    
    async createNewDbBackupFile(dbFilePath, dbName)
    {
        try{        
            const dbBackupFile = path.resolve(dbFilePath);
            await this.sysExecv("nice", 
                                [
                                  "-n", "10", /* set process to have lower priority */
                                  "pg_dump",
                                  "-h", appEnv.DB_HOST,
                                  "-p", appEnv.DB_PORT,
                                  "-U", appEnv.DB_USER,
                                  "-F", "c",           /* <-- custom format (.backup) */
                                  "-b",                // include large objects (BLOBs)
                                  //"-v",                // verbose mode
                                  "-f", dbFilePath,    // write output directly to file
                                  dbName,
                                ],
                                { 
                                    env: {
                                             ...process.env,
                                             PGPASSWORD: appEnv.DB_PASSWORD,
                                         }
                                });
        }
        catch (error)
        {
            console.log("[db]::restoreTmpDb ==> Failed\n", error);
        }
    },


    //async removeUserTrace(dbName, userId)
    async removeUserTrace(dbSeq, userId)
    {
        /*
            try{
                const pathDirScripts = path.resolve(appEnv.PATH_SCRIPTS);
                const pathFileBashScript = path.join(pathDirScripts, "bs__db_ops.sh");
                const pathFileSql = path.join(pathDirScripts, "q.sql");                                   
                console.log(`[db]::removeUserTrace == delete user from db backup`);

                await this.sysExecv("nice", [
                                              "-n", "10",
                                              pathFileBashScript, 
                                              userId, "-d"],
                                            { 
                                               env: { 
                                                         ...process.env,
                                                         PGPASSWORD: appEnv.DB_PASSWORD, }
                                            });
                await this.sysExecv("nice",
                                    [ 
                                        "-n", "10",
                                        "psql",
                                        "-h", appEnv.DB_HOST,
                                        "-p", appEnv.DB_PORT,
                                        "-U", appEnv.DB_USER,
                                        "-d", dbName,
                                        "-f", pathFileSql
                                    ],
                                    { 
                                        env: {
                                                 ...process.env,
                                                 PGPASSWORD: appEnv.DB_PASSWORD,
                                             }
                                    });
        }
        catch (error)
        {
            console.log("[db]::restoreTmpDb ==> Failed\n", error);
        }
        */
         try
         {
            // destroy user within database 
            await dbSeq.query(sqlQueryProfileDel,
                                 {
                                   replacements: { id: userId },
                                   type: Sequelize.QueryTypes.DELETE
                                 });
                                  
            // destroy userId within database table (userIdRegister)
            await dbSeq.query(sqlQueryUserIdDel,
                              {
                                 replacements: { id: userId },
                                 type: Sequelize.QueryTypes.DELETE
                              });
         }
         catch(error)
         {
            console.log("[db]::removeUserTrace ==> Failed\n", error);
         }
    },
    
    
    
    async removeUsersFromDbBackup()
    {
       let dbFileList=[];
       try
       {
           // Fetch the user id of all users who removed their account.
           const userIdList = await UserIdRegisterService.getUserIdEntries();
           
           // Fetch the filepath of all the database as a list or array.
           const dirPathDbBackup = path.resolve(dirName)
           if (fs.existsSync(dirPathDbBackup))
           {
              dbFileList = fs.readdirSync( dirPathDbBackup );
              //console.log(`[db]::removeUsersFromDbBackup == folder exists`);
           }
           //console.log(`[db]::removeUsersFromDbBackup == directory: ${dirPathDbBackup}`);
           //console.log(`[db]::removeUsersFromDbBackup == nbrOfUsers:${userIdList.length}`);
           //console.log(`[db]::removeUsersFromDbBackup == nbOfDbFiles:${dbFileList.length}`)
           //console.log(`[db]::removeUsersFromDbBackup: `, dbFileList);
           
           setTimeout( ()=>{}, 2000);
           if ((dbFileList.length !== 0) && (userIdList.length !== 0))
           {
               // restore the db as tmpdb
               for (const dbFile of dbFileList)
               {
                   const dbFilePath = path.join(dirPathDbBackup, dbFile);
                   //console.log(`[db]::removeUsersFromDbBackup == ${dbFilePath}`);
                   const tmpdbSeq = await this.restoreTmpDb( dbFilePath, tmpDbName );
                   //setTimeout( ()=>{}, 5000);
                   await tmpdbSeq.authenticate()
                       .then(() => console.log('Database connected!', dbFilePath, tmpDbName))
                       .catch(err => {console.error('tmp DB connection error:', err); return;});
                   
                   // destroy all the user account within restored database (tmpdb)
                   for (const user of userIdList)
                   {
                        console.log( "current user: ", user.userId );
                        //await this.removeUserTrace( tmpDbName, user.userId );
                        await this.removeUserTrace( tmpdbSeq, user.userId );
                   }
                   
                   // recreate/update backup for current tmpdb
                   // + terminate connection to tmpdb
                   tmpdbSeq.close(); 
                   
                   // + delete the db backup file that contains user trace.
                   this.removeDbFile( dirPathDbBackup, dbFile );

                   // + create a new db backup file from tmpdb (without user trace)
                   await this.createNewDbBackupFile(dbFilePath, tmpDbName);

                   // + delete the tmpdb after creating its backup file 
                   await this.dropTmpDb(tmpDbName);
               }
               
               // At this point all the databases have been cleaned to remove user ids
               // -- of users that requested that their account be removed.
               // delete all userId from the main database table (userIdRegister)
               await UserIdRegisterService.deleteAllUserIdEntries();
           }
           
           
       }
       catch (error)
       {
            console.log("[db]::removeUsersFromDbBackup ==> Failed\n", error);
       }

    },



    async  createBackupDir( dirName )
    {
        let dirBackup = "";
    
        try
        {
            dirBackup = path.resolve(dirName);
            //dirBackup = dirName;
            //console.log("createBackupDir:: ", dirBackup);
    
            if (!fs.existsSync(dirBackup))
            {
                fs.mkdirSync(dirBackup);
                console.log("createBackupDir:: creating folder.." );
            }
            else
            {
                console.log("createBackupDir:: folder exist..");
            }
        }
        catch (error)
        {
            console.log("createBackupDir:: Failed\n", error);
            return (false);
        }
        return (dirBackup);
    },




    async  dirIsEmpty( dirName )
    {
        let retCode = false;
        console.log("dirIsEmpty:: ", dirName)
        try 
        {
            const files = fs.readdirSync( dirName );
            retCode =  (files.length === 0) ? true : false;
        } 
        catch (error) 
        {
            console.log("dirIsEmpty:: Failed\n", error);
            retCode = false;
        }
        return (retCode);
    },



    async createBakupFilename()
    {
        let timestamp = "";
        let fileName = "db_";
        const fileExt  = ".backup";
        try
        {
            timestamp = new Date().toISOString().replace(/[-:]/g, '');
            timestamp = timestamp.split('.')[0];
            timestamp = timestamp.replace('T', '_T');
            fileName += ('v0__' + timestamp + fileExt);
            console.log(fileName);
            console.log("[db][createBakupFilename] == ", fileName);
        }
        catch (error)
        {
            console.log("[db][createBakupFilename] :: Failed", error);
            fileName = "";
        }
        return (fileName);
    },




    renameDbFile( dirPath, filenameOld, filenameNew)
    {
        const filePathOld = path.join(dirPath, filenameOld);
        const filePathNew = path.join(dirPath, filenameNew);
        fs.rename( filePathOld, filePathNew, (error) => {
            if (error)
            {
                console.log("[db][renameDbFile] => Failed", error);
            }
            else
            {
                console.log("[db][renameDbFile] => Success", ` (${filenameNew})`);
            }
==============




02==
    /** Transmit the backup to another server */
    async push()
    {
        const scriptPath = path.join(appEnv.PROJ_DIR_SCRIPTS, "bs__db_bakup_push.sh");                                   
        await this.sysExecv("nice",
                             [ "-n", "10", scriptPath, ],
                             { env: { ...process.env, } }
                           );
    },


    async  createDbBackup()
    {
        let dirPath = "";
        let dbFileName = "";
        let dbFilePath = "";
        

        try 
        {
            console.log("[db] == Executing scheduled backup routine");
            dirPath = await this.createBackupDir( dirName );
            dbFileName = await this.createBakupFilename();
            dbFilePath = path.join( dirPath, dbFileName);
            await this.rotateDbFileNames(dirPath, maxNbrOfDbFiles);
            await this.createNewDbBackupFile(dbFilePath, appEnv.DB_NAME);
        } 
        catch (error)
        {
            console.log("[createDbBackup] ==> failed", error);
==================================================================
