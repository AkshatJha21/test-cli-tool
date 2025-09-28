#!/usr/bin/env node
import yargs from "yargs";
import { hideBin } from "yargs/helpers";
import chalk from "chalk";
import boxen from "boxen";

// const header = chalk.green;

// const usage = header("\nUsage: mycli -l <language> -s <sentence> \n" 
//     + boxen(header("\n" + "Translates a sentence to a specific language" + "\n"), {
//         padding: 1,
//         borderColor: 'green',
//         dimBorder: true
//     }) + "\n");

// const options = yargs(hideBin(process.argv))
//     .usage(usage)
//     .option("l", { 
//         alias: "language",
//         describe: "Translate to language",
//         type: "string",
//         demandOption: false
//     })
//     .option("s", {
//         alias: "sentence",
//         describe: "Sentence to be translated",
//         type: "string",
//         demandOption: false
//     })
//     .help(true)
//     .argv;

const serve = (port) => {
    console.log(chalk.green('Server is live at', port));
}

yargs(hideBin(process.argv))
    .command('serve [port]', 'start the server', (yargs) => {
        return yargs
            .positional('port', {
                describe: 'port to bind on',
                default: 5000
            })
    }, (argv) => {
        if (argv.verbose) console.info(chalk.yellow(`start server on :${argv.port}`));
        serve(argv.port);
    })
    .option('verbose', {
        alias: 'v',
        type: 'boolean',
        description: 'Run with verbose logging'
    })
    .parse();